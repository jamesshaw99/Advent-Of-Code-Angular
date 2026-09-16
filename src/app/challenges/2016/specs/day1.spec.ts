import { year2016day1 } from '../day1';

describe('2016 day1', () => {
  describe('part1', () => {
    it('finds the distance for a simple two-step path', () => {
      // Arrange
      const dayInstance = new year2016day1();
      dayInstance.input = ['R2, L3'];

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Blocks away from Easter Bunny HQ: 5');
    });

    it('finds the distance when the path doubles back', () => {
      // Arrange
      const dayInstance = new year2016day1();
      dayInstance.input = ['R2, R2, R2'];

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Blocks away from Easter Bunny HQ: 2');
    });

    it('finds the distance for a longer path', () => {
      // Arrange
      const dayInstance = new year2016day1();
      dayInstance.input = ['R5, L5, R5, R3'];

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Blocks away from Easter Bunny HQ: 12');
    });
  });

  describe('part2', () => {
    it('finds the distance to the first location visited twice', () => {
      // Arrange
      const dayInstance = new year2016day1();
      dayInstance.input = ['R8, R4, R4, R8'];

      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Blocks away from the first location visited twice: 4');
    });
  });
});
