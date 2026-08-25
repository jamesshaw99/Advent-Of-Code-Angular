import { year2023day13 } from '../day13';

describe('2023 day13', () => {
  const officialInput = [
    '#.##..##.',
    '..#.##.#.',
    '##......#',
    '##......#',
    '..#.##.#.',
    '..##..##.',
    '#.#.##.#.',
    '',
    '#...##..#',
    '#....#..#',
    '..##..###',
    '#####.##.',
    '#####.##.',
    '..##..###',
    '#....#..#',
  ];

  describe('part1', () => {
    it('sums columns left of vertical reflections plus 100x rows above horizontal reflections', () => {
      // Arrange
      const dayInstance = new year2023day13();
      dayInstance.input = officialInput;

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Summary: 405');
    });
  });

  describe('part2', () => {
    it('sums reflections found after fixing exactly one smudge per pattern', () => {
      // Arrange
      const dayInstance = new year2023day13();
      dayInstance.input = officialInput;

      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Summary: 400');
    });
  });
});
