import { year2020day12 } from '../day12';

describe('2020 day12', () => {
  let instance: year2020day12;

  beforeEach(() => {
    // Arrange
    instance = new year2020day12();
    instance.input = ['F10', 'N3', 'F7', 'R90', 'F11'];
    instance.preChallenge();
  });

  describe('part1', () => {
    it('moves the ship directly and reports the Manhattan distance', () => {
      // Act
      const result = instance.part1();

      // Assert
      expect(result).toBe('Manhattan distance: 25');
    });
  });

  describe('part2', () => {
    it('moves the ship via the rotating waypoint and reports the Manhattan distance', () => {
      // Act
      const result = instance.part2();

      // Assert
      expect(result).toBe('Manhattan distance: 286');
    });
  });
});
