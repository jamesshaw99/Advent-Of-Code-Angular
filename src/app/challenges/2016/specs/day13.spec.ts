import { year2016day13 } from '../day13';

describe('2016 day13', () => {
  describe('shortestPathTo', () => {
    it('finds the fewest steps to the AoC sample target with favorite number 10', () => {
      // Arrange
      const dayInstance = new year2016day13();

      // Act
      const result = dayInstance.shortestPathTo(7, 4, 10);

      // Assert
      expect(result).toBe(11);
    });
  });

  describe('reachableWithinSteps', () => {
    it('counts locations reachable within a small step budget', () => {
      // Arrange
      const dayInstance = new year2016day13();

      // Act
      const result = dayInstance.reachableWithinSteps(11, 10);

      // Assert
      expect(result).toBeGreaterThanOrEqual(12);
    });
  });
});
