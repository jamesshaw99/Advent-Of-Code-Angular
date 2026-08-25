import { manhattanDistance, readingOrder } from '../grid';

describe('grid', () => {
  describe('readingOrder', () => {
    it('sorts by y first', () => {
      // Arrange
      const points = [{ x: 5, y: 1 }, { x: 0, y: 0 }];

      // Act
      const result = [...points].sort(readingOrder);

      // Assert
      expect(result).toEqual([{ x: 0, y: 0 }, { x: 5, y: 1 }]);
    });

    it('sorts by x when y is equal', () => {
      // Arrange
      const points = [{ x: 2, y: 3 }, { x: 1, y: 3 }];

      // Act
      const result = [...points].sort(readingOrder);

      // Assert
      expect(result).toEqual([{ x: 1, y: 3 }, { x: 2, y: 3 }]);
    });
  });

  describe('manhattanDistance', () => {
    it('computes the sum of absolute coordinate differences', () => {
      // Act
      const result = manhattanDistance(4, 3, 1, 1);

      // Assert
      expect(result).toBe(5);
    });

    it('returns 0 for identical points', () => {
      // Act
      const result = manhattanDistance(2, 2, 2, 2);

      // Assert
      expect(result).toBe(0);
    });
  });
});
