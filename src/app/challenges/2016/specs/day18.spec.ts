import { year2016day18 } from '../day18';

describe('2016 day18', () => {
  describe('countSafeTiles', () => {
    it('counts safe tiles across a small 3-row sample', () => {
      // Arrange
      const dayInstance = new year2016day18();

      // Act
      const result = dayInstance.countSafeTiles('..^^.', 3);

      // Assert
      expect(result).toBe(6);
    });

    it('counts safe tiles across the AoC 10-row sample', () => {
      // Arrange
      const dayInstance = new year2016day18();

      // Act
      const result = dayInstance.countSafeTiles('.^^.^.^^^^', 10);

      // Assert
      expect(result).toBe(38);
    });
  });

  describe('part1', () => {
    it('reports the safe tile count using the "Safe tiles in the first 40 rows" wording', () => {
      // Arrange
      const dayInstance = new year2016day18();
      dayInstance.input = ['.^^.^.^^^^'];

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result.startsWith('Safe tiles in the first 40 rows: ')).toBe(true);
    });
  });
});
