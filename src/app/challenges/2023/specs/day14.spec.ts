import { year2023day14 } from '../day14';

describe('2023 day14', () => {
  const officialInput = [
    'O....#....',
    'O.OO#....#',
    '.....##...',
    'OO.#O....O',
    '.O.....O#.',
    'O.#..O.#.#',
    '..O..#O..O',
    '.......O..',
    '#....###..',
    '#OO..#....',
  ];

  describe('part1', () => {
    it('tilts rocks north and sums their load on the north beams', () => {
      // Arrange
      const dayInstance = new year2023day14();
      dayInstance.input = officialInput;

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Total load: 136');
    });
  });

  describe('part2', () => {
    it('sums the north load after 1000000000 spin cycles', () => {
      // Arrange
      const dayInstance = new year2023day14();
      dayInstance.input = officialInput;

      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Total load: 64');
    });
  });
});
