import { knotHashRound } from '../../../helpers/knotHash';
import { year2017day10 } from '../day10';

describe('2017 day10', () => {
  describe('part1', () => {
    it('twists a list using the reversal-length algorithm and multiplies the first two values', () => {
      // Arrange
      const lengths = [3, 4, 1, 5];
      const list = [0, 1, 2, 3, 4];

      // Act
      const result = knotHashRound(lengths, list, 0, 0);

      // Assert
      expect(result.list).toEqual([3, 4, 2, 1, 0]);
      expect(result.list[0] * result.list[1]).toBe(12);
    });

    it('computes the round product for a given list size using computeRoundProduct', () => {
      // Arrange
      const dayInstance = new year2017day10();
      dayInstance.input = ['3,4,1,5'];

      // Act
      const result = dayInstance.computeRoundProduct(5);

      // Assert
      expect(result).toBe(12);
    });
  });

  describe('part2', () => {
    it('computes the full dense knot hash for input "1,2,3"', () => {
      // Arrange
      const dayInstance = new year2017day10();
      dayInstance.input = ['1,2,3'];

      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Knot hash: 3efbe78a8d82f29979031a4aa0b16a9d');
    });

    it('computes the full dense knot hash for input "1,2,4"', () => {
      // Arrange
      const dayInstance = new year2017day10();
      dayInstance.input = ['1,2,4'];

      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Knot hash: 63960835bcdc130f0b66d7ff4f6a5a8e');
    });
  });
});
