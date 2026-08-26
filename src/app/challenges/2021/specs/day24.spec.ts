import { year2021day24 } from '../day24';

function runAlu(programLines: string[], inputDigits: number[]): Record<string, number> {
  const registers: Record<string, number> = { w: 0, x: 0, y: 0, z: 0 };
  let inputIndex = 0;
  const resolve = (token: string): number => (/^-?\d+$/.test(token) ? parseInt(token, 10) : registers[token]);

  for (const line of programLines) {
    const [op, a, b] = line.split(' ');
    if (op === 'inp') registers[a] = inputDigits[inputIndex++];
    else if (op === 'add') registers[a] += resolve(b);
    else if (op === 'mul') registers[a] *= resolve(b);
    else if (op === 'div') registers[a] = Math.trunc(registers[a] / resolve(b));
    else if (op === 'mod') registers[a] = registers[a] % resolve(b);
    else if (op === 'eql') registers[a] = registers[a] === resolve(b) ? 1 : 0;
  }

  return registers;
}

function buildBlock(divz: number, addx: number, addy: number): string[] {
  return [
    'inp w',
    'mul x 0',
    'add x z',
    'mod x 26',
    `div z ${divz}`,
    `add x ${addx}`,
    'eql x w',
    'eql x 0',
    'mul y 0',
    'add y 25',
    'mul y x',
    'add y 1',
    'mul z y',
    'mul y 0',
    'add y w',
    `add y ${addy}`,
    'mul y x',
    'add z y',
  ];
}

describe('2021 day24', () => {
  let dayInstance: year2021day24;

  beforeEach(() => {
    // Arrange
    dayInstance = new year2021day24();
  });

  describe('raw ALU instruction semantics', () => {
    it.each([
      [[5], -5],
      [[-3], 3],
    ])('negates a single input digit %s into x', (inputDigits, expectedX) => {
      // Arrange
      const program = ['inp x', 'mul x -1'];

      // Act
      const result = runAlu(program, inputDigits);

      // Assert
      expect(result['x']).toBe(expectedX);
    });

    it.each([
      [[2, 6], 1],
      [[2, 7], 0],
      [[3, 9], 1],
    ])('checks whether the first input tripled equals the second input for %s', (inputDigits, expectedZ) => {
      // Arrange
      const program = ['inp z', 'inp x', 'mul z 3', 'eql z x'];

      // Act
      const result = runAlu(program, inputDigits);

      // Assert
      expect(result['z']).toBe(expectedZ);
    });
  });

  describe('solveMonad via a synthetic 14-block program', () => {
    const pushConstants = { divz: 1, addx: 12, addy: 8 };
    const popConstants = { divz: 26, addx: -8, addy: 3 };

    const blocks: string[][] = [];
    for (let i = 0; i < 7; i++) {
      blocks.push(buildBlock(pushConstants.divz, pushConstants.addx, pushConstants.addy));
    }
    for (let i = 0; i < 7; i++) {
      blocks.push(buildBlock(popConstants.divz, popConstants.addx, popConstants.addy));
    }
    const syntheticProgram = blocks.flat();

    beforeEach(() => {
      // Arrange
      dayInstance.input = syntheticProgram;
      dayInstance.preChallenge();
    });

    it.each([
      ['part1' as const],
      ['part2' as const],
    ])('returns a 14-digit model number with no zero digits for %s', async (method) => {
      // Act
      const result = await dayInstance[method]();

      // Assert
      const digits = result.split(': ')[1];
      expect(digits).toMatch(/^[1-9]{14}$/);
    });

    it('produces a max-mode model number that the real ALU program reduces to z===0', async () => {
      // Arrange
      const result = await dayInstance.part1();
      const digits = result
        .split(': ')[1]
        .split('')
        .map(Number);

      // Act
      const registers = runAlu(syntheticProgram, digits);

      // Assert
      expect(registers['z']).toBe(0);
    });

    it('produces a min-mode model number that the real ALU program reduces to z===0', async () => {
      // Arrange
      const result = await dayInstance.part2();
      const digits = result
        .split(': ')[1]
        .split('')
        .map(Number);

      // Act
      const registers = runAlu(syntheticProgram, digits);

      // Assert
      expect(registers['z']).toBe(0);
    });
  });

  describe('extractBlockConstants defensive validation', () => {
    it('throws a descriptive error when a block does not start with inp w', () => {
      // Arrange
      const malformedProgram = buildBlock(1, 12, 8);
      malformedProgram[0] = 'add w 1';
      dayInstance.input = malformedProgram.concat(new Array(13 * 18).fill('add x 0'));
      dayInstance.preChallenge();

      // Act
      const act = () => dayInstance.part1();

      // Assert
      expect(act).toThrow(/expected 'inp w'/);
    });
  });
});
