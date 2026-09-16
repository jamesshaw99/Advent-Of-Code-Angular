import { year2016day16 } from '../day16';

describe('2016 day16', () => {
  describe('fillAndChecksum', () => {
    it('produces the AoC sample checksum for a 20-bit disk', () => {
      // Arrange
      const dayInstance = new year2016day16();

      // Act
      const result = dayInstance.fillAndChecksum('10000', 20);

      // Assert
      expect(result).toBe('01100');
    });
  });

  describe('part1', () => {
    it('computes the checksum for the 272-bit disk', () => {
      // Arrange
      const dayInstance = new year2016day16();
      dayInstance.input = ['10000'];

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result.startsWith('Checksum for the disk: ')).toBe(true);
      expect(result.split(': ')[1].length % 2).toBe(1);
    });
  });
});
