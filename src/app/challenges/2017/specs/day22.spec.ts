import { year2017day22 } from '../day22';

describe('2017 day22', () => {
  const sampleGrid = [
    '..#',
    '#..',
    '...',
  ];

  describe('runBursts (part1 binary state)', () => {
    it('causes 41 infections after 70 bursts on the official sample grid', () => {
      // Arrange
      const dayInstance = new year2017day22();

      // Act
      const result = dayInstance.runBursts(sampleGrid, 70, false);

      // Assert
      expect(result).toBe(41);
    });
  });

  describe('runBursts (part2 four-state)', () => {
    it('causes 26 infections after 100 bursts on the official sample grid', () => {
      // Arrange
      const dayInstance = new year2017day22();

      // Act
      const result = dayInstance.runBursts(sampleGrid, 100, true);

      // Assert
      expect(result).toBe(26);
    });
  });
});
