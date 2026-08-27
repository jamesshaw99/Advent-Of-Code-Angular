import { year2017day5 } from '../day5';

describe('2017 day5', () => {
  describe('part1', () => {
    it('counts steps taken to exit the list, incrementing offsets after each jump', () => {
      // Arrange
      const dayInstance = new year2017day5();
      dayInstance.input = ['0', '3', '0', '1', '-3'];

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Steps taken to exit the offset list: 5');
    });
  });

  describe('part2', () => {
    it('counts steps taken to exit the list, decrementing offsets of 3 or more', () => {
      // Arrange
      const dayInstance = new year2017day5();
      dayInstance.input = ['0', '3', '0', '1', '-3'];

      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Steps taken to exit the offset list with the new jump rule: 10');
    });
  });
});
