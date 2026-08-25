import { year2023day16 } from '../day16';

describe('2023 day16', () => {
  const officialInput = [
    '.|...\\....',
    '|.-.\\.....',
    '.....|-...',
    '........|.',
    '..........',
    '.........\\',
    '..../.\\\\..',
    '.-.-/..|..',
    '.|....-|.\\',
    '..//.|....',
  ];

  describe('part1', () => {
    it('counts energized tiles when the beam enters top-left heading right', () => {
      // Arrange
      const dayInstance = new year2023day16();
      dayInstance.input = officialInput;

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Energized tiles: 46');
    });
  });

  describe('part2', () => {
    it('finds the starting edge beam that energizes the most tiles', () => {
      // Arrange
      const dayInstance = new year2023day16();
      dayInstance.input = officialInput;

      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Best energized tiles: 51');
    });
  });
});
