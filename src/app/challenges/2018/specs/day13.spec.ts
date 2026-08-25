import { year2018day13 } from '../day13';

describe('2018 day13', () => {
  let instance: year2018day13;

  beforeEach(() => {
    instance = new year2018day13();
  });

  describe('part1', () => {
    it('finds the location of the first crash', () => {
      // Arrange
      instance.input = [
        '/->-\\        ',
        '|   |  /----\\',
        '| /-+--+-\\  |',
        '| | |  | v  |',
        '\\-+-/  \\-+--/',
        '  \\------/   ',
      ];
      instance.preChallenge();

      // Act
      const result = instance.part1();

      // Assert
      expect(result).toBe('7,3');
    });
  });

  describe('part2', () => {
    it('finds the location of the last remaining cart', () => {
      // Arrange
      instance.input = [
        '/>-<\\  ',
        '|   |  ',
        '| /<+-\\',
        '| | | v',
        '\\>+</ |',
        '  |   ^',
        '  \\<->/',
      ];
      instance.preChallenge();

      // Act
      const result = instance.part2();

      // Assert
      expect(result).toBe('6,4');
    });
  });
});
