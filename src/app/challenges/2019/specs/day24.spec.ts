import { year2019day24 } from '../day24';

describe('2019 day24', () => {
  let instance: year2019day24;

  beforeEach(() => {
    // Arrange
    instance = new year2019day24();
    instance.input = ['....#', '#..#.', '#..##', '..#..', '#....'];
    instance.preChallenge();
  });

  describe('part1', () => {
    it('finds the biodiversity rating of the first repeated grid layout', () => {
      // Act
      const result = instance.part1();

      // Assert
      expect(result).toBe('Biodiversity rating: 2129920');
    });
  });

  describe('part2', () => {
    it('counts the total bugs across all recursive layers after 10 minutes', () => {
      // Arrange
      instance.minutes = 10;

      // Act
      const result = instance.part2();

      // Assert
      expect(result).toBe('Total bugs across all recursive layers: 99');
    });
  });
});
