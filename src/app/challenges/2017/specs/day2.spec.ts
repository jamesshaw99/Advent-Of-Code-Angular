import { year2017day2 } from '../day2';

describe('2017 day2', () => {
  describe('part1', () => {
    it('sums the difference between the max and min of each row', () => {
      // Arrange
      const dayInstance = new year2017day2();
      dayInstance.input = ['5 1 9 5', '7 5 3', '2 4 6 8'];

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Checksum (sum of max minus min per row): 18');
    });
  });

  describe('part2', () => {
    it('sums the quotient of the evenly divisible pair in each row', () => {
      // Arrange
      const dayInstance = new year2017day2();
      dayInstance.input = ['5 9 2 8', '9 4 7 3', '3 8 6 5'];

      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Checksum (sum of evenly divisible quotients): 9');
    });
  });
});
