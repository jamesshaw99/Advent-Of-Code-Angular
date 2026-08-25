import { year2024day17 } from '../day17';

describe('2024 day17', () => {
  let instance: year2024day17;

  const input: string[] = [
    'Register A: 729',
    'Register B: 0',
    'Register C: 0',
    '',
    'Program: 0,1,5,4,3,0',
  ];

  beforeEach(() => {
    instance = new year2024day17();
  });

  describe('preChallenge', () => {
    it('should parse the registers and program', () => {
      // Arrange
      instance.input = input;

      // Act
      instance.preChallenge();

      // Assert
      expect(instance.registerA).toBe(729n);
      expect(instance.registerB).toBe(0n);
      expect(instance.registerC).toBe(0n);
      expect(instance.program).toEqual([0, 1, 5, 4, 3, 0]);
    });
  });

  describe('challenges', () => {
    it('should produce the expected output string in part1', () => {
      // Arrange
      instance.input = input;
      instance.preChallenge();

      // Act
      const result = instance.part1();

      // Assert
      expect(result).toBe('Program output: 4,6,3,5,6,3,5,2,1,0');
    });
  });

  describe('findLowestQuineA', () => {
    it('should find the lowest initial A that makes the program output a copy of itself', () => {
      // Act
      const result = instance.findLowestQuineA([0, 3, 5, 4, 3, 0]);

      // Assert
      expect(result).toBe(117440n);
    });

    it('should not overflow 32-bit bitwise operations when the search explores very large candidate A values', () => {
      // Arrange
      const program = [2, 4, 1, 7, 7, 5, 0, 3, 4, 0, 1, 7, 5, 5, 3, 0];

      // Act
      const result = instance.findLowestQuineA(program);

      // Assert
      expect(result).not.toBeNull();
      expect(instance.runProgram(result!, 0n, 0n, program).output).toEqual(program);
    });
  });

  describe('challenges (part2)', () => {
    it('should report the lowest quine A for the part2 example program', () => {
      // Arrange
      instance.input = [
        'Register A: 2024',
        'Register B: 0',
        'Register C: 0',
        '',
        'Program: 0,3,5,4,3,0',
      ];
      instance.preChallenge();

      // Act
      const result = instance.part2();

      // Assert
      expect(result).toBe('Lowest initial A that outputs a copy of the program: 117440');
    });
  });

  describe('runProgram (worked examples)', () => {
    it('should output 0,1,2 if register A contains 10 and the program is 5,0,5,1,5,4', () => {
      // Act
      const result = instance.runProgram(10n, 0n, 0n, [5, 0, 5, 1, 5, 4]);

      // Assert
      expect(result.output).toEqual([0, 1, 2]);
    });

    it('should output 4,2,5,6,7,7,7,7,3,1,0 and leave A at 0 if A contains 2024 and the program is 0,1,5,4,3,0', () => {
      // Act
      const result = instance.runProgram(2024n, 0n, 0n, [0, 1, 5, 4, 3, 0]);

      // Assert
      expect(result.output).toEqual([4, 2, 5, 6, 7, 7, 7, 7, 3, 1, 0]);
      expect(result.a).toBe(0n);
    });

    it.each([
      { description: 'should set register B to 1 if register C contains 9 and the program is 2,6', a: 0n, b: 0n, c: 9n, program: [2, 6], expectedB: 1n },
      { description: 'should set register B to 26 if register B contains 29 and the program is 1,7', a: 0n, b: 29n, c: 0n, program: [1, 7], expectedB: 26n },
      { description: 'should set register B to 44354 if B contains 2024 and C contains 43690 and the program is 4,0', a: 0n, b: 2024n, c: 43690n, program: [4, 0], expectedB: 44354n },
      { description: 'should not truncate XOR results when B or C exceed the 32-bit integer range', a: 0n, b: 274877906944n, c: 1n, program: [1, 5], expectedB: 274877906944n ^ 5n },
    ])('$description', ({ a, b, c, program, expectedB }) => {
      // Act
      const result = instance.runProgram(a, b, c, program);

      // Assert
      expect(result.b).toBe(expectedB);
    });
  });
});
