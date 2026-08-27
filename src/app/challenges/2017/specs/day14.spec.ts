import { year2017day14 } from '../day14';

describe('2017 day14', () => {
  describe('part1', () => {
    it('returns the total number of used squares in the 128x128 grid', () => {
      // Arrange
      const dayInstance = new year2017day14();
      dayInstance.input = ['flqrgnkx'];

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Number of used squares: 8108');
    });
  });

  describe('part2', () => {
    it('returns the number of distinct connected regions of used squares', () => {
      // Arrange
      const dayInstance = new year2017day14();
      dayInstance.input = ['flqrgnkx'];

      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Number of distinct connected regions: 1242');
    });
  });
});
