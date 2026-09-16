import { year2016day5 } from '../day5';

describe('2016 day5', () => {
  describe('part1', () => {
    it(
      'mines an eight character password from the sixth hex digit of each matching hash',
      async () => {
        // Arrange
        const dayInstance = new year2016day5();
        dayInstance.input = ['abc'];

        // Act
        const result = await dayInstance.part1();

        // Assert
        expect(result).toBe('Password: 18f47a30');
      },
      20000
    );
  });

  describe('part2', () => {
    it(
      'mines a password by placing hash characters at the position given by the sixth hex digit',
      async () => {
        // Arrange
        const dayInstance = new year2016day5();
        dayInstance.input = ['abc'];

        // Act
        const result = await dayInstance.part2();

        // Assert
        expect(result).toBe('Password: 05ace8e3');
      },
      20000
    );
  });
});
