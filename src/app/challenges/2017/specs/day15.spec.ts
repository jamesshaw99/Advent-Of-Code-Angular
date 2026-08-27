import { year2017day15 } from '../day15';

describe('2017 day15', () => {
  describe('countMatches (part1 mode)', () => {
    it('returns 1 match for seeds 65/8921 over the first 5 pairs', () => {
      // Arrange
      const dayInstance = new year2017day15();

      // Act
      const result = dayInstance.countMatches(65, 8921, 5, false);

      // Assert
      expect(result).toBe(1);
    });
  });

  describe('countMatches (part2 mode)', () => {
    it('returns 1 match for seeds 65/8921 over the first 1056 filtered pairs', () => {
      // Arrange
      const dayInstance = new year2017day15();

      // Act
      const result = dayInstance.countMatches(65, 8921, 1056, true);

      // Assert
      expect(result).toBe(1);
    });
  });
});
