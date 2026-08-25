import { year2020day17 } from '../day17';

describe('2020 day17', () => {
  let instance: year2020day17;

  beforeEach(() => {
    // Arrange
    instance = new year2020day17();
    instance.input = ['.#.', '..#', '###'];
    instance.preChallenge();
  });

  describe('part1', () => {
    it('counts active cubes after 6 cycles in 3D', () => {
      // Act
      const result = instance.part1();

      // Assert
      expect(result).toBe('Remaining active cubes after 6th cycle: 112');
    });
  });

  describe('part2', () => {
    it('counts active cubes after 6 cycles in 4D', () => {
      // Act
      const result = instance.part2();

      // Assert
      expect(result).toBe('Remaining active cubes after 6th cycle: 848');
    });
  });
});
