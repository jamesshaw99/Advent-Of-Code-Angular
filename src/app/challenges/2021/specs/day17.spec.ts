import { year2021day17 } from '../day17';

describe('2021 day17', () => {
  const officialInput = ['target area: x=20..30, y=-10..-5'];

  let dayInstance: year2021day17;

  beforeEach(() => {
    // Arrange
    dayInstance = new year2021day17();
    dayInstance.input = officialInput;
    dayInstance.preChallenge();
  });

  describe('part1', () => {
    it('finds the highest y position reachable while still hitting the target', () => {
      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Highest y position: 45');
    });
  });

  describe('part2', () => {
    it('counts the distinct initial velocities that hit the target', () => {
      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Number of velocities that hit the target: 112');
    });
  });
});
