import { fullKnotHash, knotHashRound } from '../knotHash';

describe('knotHash', () => {
  describe('knotHashRound', () => {
    it('twists a small list by one round and yields the AoC sample list', () => {
      // Arrange
      const lengths = [3, 4, 1, 5];
      const list = [0, 1, 2, 3, 4];

      // Act
      const result = knotHashRound(lengths, list, 0, 0);

      // Assert
      expect(result.list).toEqual([3, 4, 2, 1, 0]);
      expect(result.list[0] * result.list[1]).toBe(12);
    });
  });

  describe('fullKnotHash', () => {
    it('hashes the empty string', () => {
      // Arrange
      const input = '';

      // Act
      const result = fullKnotHash(input);

      // Assert
      expect(result).toBe('a2582a3a0e66e6e86e3812dcb672a272');
    });

    it('hashes "AoC 2017"', () => {
      // Arrange
      const input = 'AoC 2017';

      // Act
      const result = fullKnotHash(input);

      // Assert
      expect(result).toBe('33efeb34ea91902bb2f59c9920caa6cd');
    });

    it('hashes "1,2,3"', () => {
      // Arrange
      const input = '1,2,3';

      // Act
      const result = fullKnotHash(input);

      // Assert
      expect(result).toBe('3efbe78a8d82f29979031a4aa0b16a9d');
    });

    it('hashes "1,2,4"', () => {
      // Arrange
      const input = '1,2,4';

      // Act
      const result = fullKnotHash(input);

      // Assert
      expect(result).toBe('63960835bcdc130f0b66d7ff4f6a5a8e');
    });
  });
});
