import { year2018day6 } from '../day6';

describe('2018 day6', () => {
  let instance: year2018day6;

  beforeEach(() => {
    instance = new year2018day6();
    // Arrange
    instance.input = ['1, 1', '1, 6', '8, 3', '3, 4', '5, 5', '8, 9'];
    instance.preChallenge();
  });

  describe('part1', () => {
    it('finds the largest finite area', () => {
      // Act
      const result = instance.part1();

      // Assert
      expect(result).toBe('Largest finite area: 17');
    });
  });

  describe('part2', () => {
    it('finds the size of the region within the given total-distance threshold', () => {
      // Act
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const result = (instance as any).regionSize(32);

      // Assert
      expect(result).toBe(16);
    });
  });
});
