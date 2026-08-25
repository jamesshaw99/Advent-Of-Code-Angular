import { year2024day3 } from '../day3';

describe('2024 day3', () => {
  let instance: year2024day3;
  const input1 = [
    `xmul(2,4)%&mul[3,7]!@^do_not_mul(5,5)+mul(32,64]then(mul(11,8)mul(8,5))`,
  ];
  const input2 = [
    `xmul(2,4)&mul[3,7]!^don't()_mul(5,5)+mul(32,64](mul(11,8)undo()?mul(8,5))`,
  ];

  beforeEach(() => {
    instance = new year2024day3();
  });

  describe('preChallenge', () => {
    it('should correctly concatenate input into memory', () => {
      // Arrange
      instance.input = input1;

      // Act
      instance.preChallenge();

      // Assert
      expect(instance.memory).toBe(
        'xmul(2,4)%&mul[3,7]!@^do_not_mul(5,5)+mul(32,64]then(mul(11,8)mul(8,5))'
      );
    });
  });

  describe('part1', () => {
    it('should calculate the sum of all multiplications in memory', () => {
      // Arrange
      instance.input = input1;
      instance.preChallenge();

      // Act
      const result = instance.part1();

      // Assert
      expect(result).toBe('Results of multiplications: 161');
    });

    it('should return 0 for memory with no valid multiplications', () => {
      // Arrange
      instance.input = ['add(2,3)', 'sub(4,5)'];
      instance.preChallenge();

      // Act
      const result = instance.part1();

      // Assert
      expect(result).toBe('Results of multiplications: 0');
    });
  });

  describe('part2', () => {
    it.each([
      { description: 'should calculate the sum of enabled multiplications only', input: input2, expected: 'Results of just enabled multiplications: 48' },
      { description: 'should handle cases with no enabled multiplications', input: ["don't()mul(4,5)don't()mul(6,7)"], expected: 'Results of just enabled multiplications: 0' },
      { description: 'should process input with multiple "do()" segments', input: ["do()mul(4,5)don't()mul(6,7)do()mul(8,9)"], expected: 'Results of just enabled multiplications: 92' },
    ])('$description', ({ input, expected }) => {
      // Arrange
      instance.input = input;
      instance.preChallenge();

      // Act
      const result = instance.part2();

      // Assert
      expect(result).toBe(expected);
    });
  });

  describe('calculate', () => {
    it('should correctly calculate sum of multiplications from a string', () => {
      // Act
      const result = instance.calculate(input1[0]);

      // Assert
      expect(result).toBe(2 * 4 + 5 * 5 + 11 * 8 + 8 * 5);
    });

    it('should return 0 if no valid multiplications are found', () => {
      // Arrange
      const input = 'add(2,3)sub(4,5)';

      // Act
      const result = instance.calculate(input);

      // Assert
      expect(result).toBe(0);
    });
  });

  describe('Edge Cases', () => {
    it.each([
      { description: 'should handle empty input gracefully', input: [] as string[], expectedPart1: 'Results of multiplications: 0', expectedPart2: 'Results of just enabled multiplications: 0' },
      { description: 'should handle memory with no valid patterns', input: ['invalid(123,456)', "junk()don't()morejunk"], expectedPart1: 'Results of multiplications: 0', expectedPart2: 'Results of just enabled multiplications: 0' },
      { description: 'should handle extremely large inputs', input: Array(1000).fill('mul(1,2)').concat("don't()mul(3,4)"), expectedPart1: 'Results of multiplications: 2012', expectedPart2: 'Results of just enabled multiplications: 2000' },
    ])('$description', ({ input, expectedPart1, expectedPart2 }) => {
      // Arrange
      instance.input = input;
      instance.preChallenge();

      // Act
      const part1Result = instance.part1();
      const part2Result = instance.part2();

      // Assert
      expect(part1Result).toBe(expectedPart1);
      expect(part2Result).toBe(expectedPart2);
    });
  });
});
