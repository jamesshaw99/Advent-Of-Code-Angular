import { year2017day19 } from '../day19';

describe('2017 day19', () => {
  const officialInput = [
    '     |          ',
    '     |  +--+    ',
    '     A  |  C    ',
    ' F---|----E|--+ ',
    '     |  |  |  D ',
    '     +B-+  +--+ ',
  ];

  describe('part1', () => {
    it('returns the letters encountered while following the pipe diagram', () => {
      // Arrange
      const dayInstance = new year2017day19();
      dayInstance.input = officialInput;

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Letters encountered along the path: ABCDEF');
    });
  });

  describe('part2', () => {
    it('returns the total number of steps taken to traverse the diagram', () => {
      // Arrange
      const dayInstance = new year2017day19();
      dayInstance.input = officialInput;

      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Total steps taken along the path: 38');
    });
  });
});
