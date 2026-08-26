import { BitReader, hexToBits } from '../bitReader';

describe('bitReader', () => {
  describe('hexToBits', () => {
    it('converts each hex character to a zero-padded 4-bit binary string', () => {
      // Arrange
      const hex = 'D2FE28';

      // Act
      const result = hexToBits(hex);

      // Assert
      expect(result).toBe('110100101111111000101000');
    });
  });

  describe('BitReader', () => {
    it('reads consecutive bit groups as numbers, advancing the cursor each time', () => {
      // Arrange
      const reader = new BitReader('110100101111111000101000');

      // Act
      const version = reader.readBits(3);
      const typeId = reader.readBits(3);

      // Assert
      expect(version).toBe(6);
      expect(typeId).toBe(4);
    });

    it('reports the number of unread bits remaining', () => {
      // Arrange
      const reader = new BitReader('11010010');

      // Act
      reader.readBits(3);

      // Assert
      expect(reader.remaining).toBe(5);
    });
  });
});
