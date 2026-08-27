import { year2017day11 } from '../day11';

describe('2017 day11', () => {
  describe('part1', () => {
    it('returns 3 for ne,ne,ne', () => {
      // Arrange
      const dayInstance = new year2017day11();
      dayInstance.input = ['ne,ne,ne'];

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Distance from the origin: 3');
    });

    it('returns 0 for ne,ne,sw,sw', () => {
      // Arrange
      const dayInstance = new year2017day11();
      dayInstance.input = ['ne,ne,sw,sw'];

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Distance from the origin: 0');
    });

    it('returns 2 for ne,ne,s,s', () => {
      // Arrange
      const dayInstance = new year2017day11();
      dayInstance.input = ['ne,ne,s,s'];

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Distance from the origin: 2');
    });

    it('returns 3 for se,sw,se,sw,sw', () => {
      // Arrange
      const dayInstance = new year2017day11();
      dayInstance.input = ['se,sw,se,sw,sw'];

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Distance from the origin: 3');
    });
  });

  describe('part2', () => {
    it('returns the maximum distance from origin reached during the walk for se,sw,se,sw,sw', () => {
      // Arrange
      const dayInstance = new year2017day11();
      dayInstance.input = ['se,sw,se,sw,sw'];

      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Furthest distance reached during the walk: 3');
    });
  });
});
