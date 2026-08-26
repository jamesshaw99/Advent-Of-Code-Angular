import { OPCODES, OPCODE_NAMES } from '../../../helpers/elfcode';
import { year2018day16 } from '../day16';

function buildFullyConstrainingInput(): string[] {
  const beforeStates = [
    [0, 1, 2, 3],
    [3, 2, 1, 0],
    [1, 2, 3, 0],
    [2, 0, 3, 1],
    [5, 3, 3, 5],
    [4, 4, 2, 7],
  ];
  const operandTriples: [number, number, number][] = [
    [0, 1, 3],
    [1, 2, 3],
    [2, 3, 1],
    [3, 0, 2],
    [0, 2, 1],
    [1, 3, 0],
  ];

  const lines: string[] = [];
  OPCODE_NAMES.forEach((mnemonic, opcodeNumber) => {
    beforeStates.forEach((before, index) => {
      const [a, b, c] = operandTriples[index];
      const after = OPCODES[mnemonic](before, a, b, c);
      lines.push(`Before: [${before.join(', ')}]`, `${opcodeNumber} ${a} ${b} ${c}`, `After:  [${after.join(', ')}]`);
    });
  });

  const setiOpcodeNumber = OPCODE_NAMES.indexOf('seti');
  lines.push('', '', `${setiOpcodeNumber} 42 0 0`);

  return lines;
}

describe('2018 day16', () => {
  let instance: year2018day16;

  beforeEach(() => {
    instance = new year2018day16();
  });

  describe('part1', () => {
    it.each([
      [['Before: [3, 2, 1, 1]', '9 2 1 2', 'After:  [3, 2, 2, 1]', '', '', ''], 1],
    ])('counts samples that behave like 3 or more opcodes', (input, expected) => {
      // Arrange
      instance.input = input;
      instance.preChallenge();

      // Act
      const result = instance.part1();

      // Assert
      expect(result).toBe(`Samples behaving like 3+ opcodes: ${expected}`);
    });
  });

  describe('part2', () => {
    it('resolves every opcode number to its mnemonic and executes the test program', () => {
      // Arrange
      instance.input = buildFullyConstrainingInput();
      instance.preChallenge();

      // Act
      const result = instance.part2();

      // Assert
      expect(result).toBe('Register 0 after execution: 42');
    });
  });
});
