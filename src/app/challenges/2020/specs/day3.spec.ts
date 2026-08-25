import { year2020day3 } from '../day3';

describe('2020 day3', () => {
  let instance: year2020day3;

  beforeEach(() => {
    // Arrange
    instance = new year2020day3();
    instance.input = [
      '..##.......',
      '#...#...#..',
      '.#....#..#.',
      '..#.#...#.#',
      '.#...##..#.',
      '..#.##.....',
      '.#.#.#....#',
      '.#........#',
      '#.##...#...',
      '#...##....#',
      '.#..#...#.#',
    ];
  });

  describe('part1', () => {
    it('counts trees encountered on the right-3-down-1 slope', () => {
      // Act
      const result = instance.part1();

      // Assert
      expect(result).toBe('We would encounter 7 trees');
    });
  });

  describe('part2', () => {
    it('multiplies the tree counts across all five slopes', () => {
      // Act
      const result = instance.part2();

      // Assert
      expect(result).toBe('Product of trees on each slope: 336');
    });
  });
});
