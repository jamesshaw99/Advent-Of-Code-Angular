import { year2018day18 } from '../day18';

describe('2018 day18', () => {
  let instance: year2018day18;

  beforeEach(() => {
    instance = new year2018day18();
  });

  describe('part1', () => {
    it.each([
      [
        [
          '.#.#...|#.',
          '.....#|##|',
          '.|..|...#.',
          '..|#.....#',
          '#.#|||#|#|',
          '...#.||...',
          '.|....|...',
          '||...#|.#|',
          '|.||||..|.',
          '...#.|..|.',
        ],
        'Resource value: 1147',
      ],
    ])('finds the resource value after ten minutes', (input, expected) => {
      // Arrange
      instance.input = input;
      instance.preChallenge();

      // Act
      const result = instance.part1();

      // Assert
      expect(result).toBe(expected);
    });
  });

  describe('part2', () => {
    it.each([
      [
        [
          '.#.#...|#.',
          '.....#|##|',
          '.|..|...#.',
          '..|#.....#',
          '#.#|||#|#|',
          '...#.||...',
          '.|....|...',
          '||...#|.#|',
          '|.||||..|.',
          '...#.|..|.',
        ],
        'Resource value: 0',
      ],
    ])('uses cycle detection to project the resource value at one billion minutes', (input, expected) => {
      // Arrange
      instance.input = input;
      instance.preChallenge();

      // Act
      const result = instance.part2();

      // Assert
      expect(result).toBe(expected);
    });
  });
});
