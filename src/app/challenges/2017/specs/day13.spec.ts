import { year2017day13 } from '../day13';

describe('2017 day13', () => {
  const officialInput = [
    '0: 3',
    '1: 2',
    '4: 4',
    '6: 4',
  ];

  describe('part1', () => {
    it('returns the sum of depth times range for every layer that catches the packet', () => {
      // Arrange
      const dayInstance = new year2017day13();
      dayInstance.input = officialInput;

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Trip severity: 24');
    });
  });

  describe('part2', () => {
    it('returns the smallest delay that avoids every scanner', () => {
      // Arrange
      const dayInstance = new year2017day13();
      dayInstance.input = officialInput;

      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Minimum delay to avoid every scanner: 10');
    });
  });
});
