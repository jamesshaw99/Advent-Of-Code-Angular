import { year2017day3 } from '../day3';

describe('2017 day3', () => {
  describe('part1', () => {
    it('returns 0 for square 1, the origin', () => {
      // Arrange
      const dayInstance = new year2017day3();
      dayInstance.input = ['1'];

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Manhattan distance from square 1: 0');
    });

    it('returns 3 for square 12', () => {
      // Arrange
      const dayInstance = new year2017day3();
      dayInstance.input = ['12'];

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Manhattan distance from square 1: 3');
    });

    it('returns 2 for square 23', () => {
      // Arrange
      const dayInstance = new year2017day3();
      dayInstance.input = ['23'];

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Manhattan distance from square 1: 2');
    });

    it('returns 31 for square 1024', () => {
      // Arrange
      const dayInstance = new year2017day3();
      dayInstance.input = ['1024'];

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Manhattan distance from square 1: 31');
    });
  });

  describe('part2', () => {
    it('returns the first spiral sum value greater than the input', () => {
      // Arrange
      const dayInstance = new year2017day3();
      dayInstance.input = ['747'];

      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('First spiral value greater than the input: 806');
    });
  });
});
