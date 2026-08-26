import { year2021day20 } from '../day20';

describe('2021 day20', () => {
  const officialInput = [
    '..#.#..#####.#.#.#.###.##.....###.##.#..###.####..#####..#....#..#..##..###..######.###...####..#..#####..##..#.#####...##.#.#..#.##..#.#......#.###.######.###.####...#.##.##..#..#..#####.....#.#....###..#.##......#.....#..#..#..##..#...##.######.####.####.#.#...#.......#..#.#.#...####.##.#......#..#...##.#.##..#...##.#.##..###.#......#.#.......#.#.#.####.###.##...#.....####.#..#..#.##.#....##..#.####....##...##..#...#......#.#.......#.......##..####..#...#.#.#...##..#.#..###..#####........#..####......#..#',
    '',
    '#..#.',
    '#....',
    '##..#',
    '..#..',
    '..###',
  ];

  let dayInstance: year2021day20;

  beforeEach(() => {
    // Arrange
    dayInstance = new year2021day20();
    dayInstance.input = officialInput;
    dayInstance.preChallenge();
  });

  describe('part1', () => {
    it('counts the lit pixels after 2 enhancement steps', () => {
      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Lit pixels after 2 steps: 35');
    });
  });

  describe('part2', () => {
    it('counts the lit pixels after 50 enhancement steps', () => {
      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Lit pixels after 50 steps: 3351');
    });
  });
});
