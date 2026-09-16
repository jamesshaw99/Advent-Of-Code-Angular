import { year2016day24 } from '../day24';

const SAMPLE = ['###########', '#0.1.....2#', '#.#######.#', '#4.......3#', '###########'];

describe('2016 day24', () => {
  describe('part1', () => {
    it('finds the fewest steps to visit every point of interest in the AoC sample maze', () => {
      // Arrange
      const dayInstance = new year2016day24();
      dayInstance.input = SAMPLE;

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Fewest steps to visit every point of interest: 14');
    });
  });

  describe('part2', () => {
    it('finds the fewest steps to visit every point of interest and return to 0', () => {
      // Arrange
      const dayInstance = new year2016day24();
      dayInstance.input = SAMPLE;

      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Fewest steps to visit every point of interest and return to 0: 20');
    });
  });
});
