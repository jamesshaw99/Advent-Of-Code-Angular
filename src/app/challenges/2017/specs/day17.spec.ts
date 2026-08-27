import { year2017day17 } from '../day17';

describe('2017 day17', () => {
  describe('valueAfterTarget', () => {
    it('finds the value immediately after 2017 when step size is 3', () => {
      // Arrange
      const dayInstance = new year2017day17();

      // Act
      const result = dayInstance.valueAfterTarget(3, 2017, 2017);

      // Assert
      expect(result).toBe(638);
    });
  });

  describe('valueAfterZero', () => {
    it('finds the value immediately after 0 for a small iteration count', () => {
      // Arrange
      const dayInstance = new year2017day17();

      // Act
      const result = dayInstance.valueAfterZero(3, 9);

      // Assert
      expect(result).toBe(9);
    });
  });

  describe('part1', () => {
    it('returns the value immediately after 2017 for the real puzzle step size', () => {
      // Arrange
      const dayInstance = new year2017day17();
      dayInstance.input = ['3'];

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Value immediately after 2017: 638');
    });
  });
});
