import { year2016day2 } from '../day2';

describe('2016 day2', () => {
  describe('part1', () => {
    it('finds the bathroom code on the square keypad', () => {
      // Arrange
      const dayInstance = new year2016day2();
      dayInstance.input = ['ULL', 'RRDDD', 'LURDL', 'UUUUD'];

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Bathroom code: 1985');
    });
  });

  describe('part2', () => {
    it('finds the bathroom code on the diamond keypad', () => {
      // Arrange
      const dayInstance = new year2016day2();
      dayInstance.input = ['ULL', 'RRDDD', 'LURDL', 'UUUUD'];

      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Bathroom code with the actual keypad: 5DB3');
    });
  });
});
