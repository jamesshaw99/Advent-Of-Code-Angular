import { year2017day6 } from '../day6';

describe('2017 day6', () => {
  describe('part1', () => {
    it('counts redistribution cycles performed before a configuration repeats', () => {
      // Arrange
      const dayInstance = new year2017day6();
      dayInstance.input = ['0 2 7 0'];

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Redistribution cycles until a configuration repeats: 5');
    });
  });

  describe('part2', () => {
    it('returns the cycle length between the first and second occurrence of the repeated configuration', () => {
      // Arrange
      const dayInstance = new year2017day6();
      dayInstance.input = ['0 2 7 0'];

      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Length of the repeating cycle: 4');
    });
  });
});
