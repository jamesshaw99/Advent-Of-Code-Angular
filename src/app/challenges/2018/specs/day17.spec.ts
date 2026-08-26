import { year2018day17 } from '../day17';

describe('2018 day17', () => {
  let instance: year2018day17;

  beforeEach(() => {
    instance = new year2018day17();
  });

  describe('part1', () => {
    it.each([
      [
        [
          'x=495, y=2..7',
          'y=7, x=495..501',
          'x=501, y=3..7',
          'x=498, y=2..4',
          'x=506, y=1..2',
          'x=498, y=10..13',
          'x=504, y=10..13',
          'y=13, x=498..504',
        ],
        'Water reachable tiles: 57',
      ],
    ])('counts every tile water can reach', (input, expected) => {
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
          'x=495, y=2..7',
          'y=7, x=495..501',
          'x=501, y=3..7',
          'x=498, y=2..4',
          'x=506, y=1..2',
          'x=498, y=10..13',
          'x=504, y=10..13',
          'y=13, x=498..504',
        ],
        'Settled water tiles: 29',
      ],
    ])('counts only tiles holding settled water', (input, expected) => {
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
