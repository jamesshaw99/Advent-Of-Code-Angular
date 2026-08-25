import { year2020day2 } from '../day2';

describe('2020 day2', () => {
  let instance: year2020day2;

  beforeEach(() => {
    // Arrange
    instance = new year2020day2();
    instance.input = ['1-3 a: abcde', '1-3 b: cdefg', '2-9 c: ccccccccc'];
    instance.preChallenge();
  });

  describe('part1', () => {
    it('counts passwords with a valid character count', () => {
      // Act
      const result = instance.part1();

      // Assert
      expect(result).toBe('2 passwords are valid');
    });
  });

  describe('part2', () => {
    it('counts passwords where exactly one of the two positions holds the letter', () => {
      // Act
      const result = instance.part2();

      // Assert
      expect(result).toBe('1 passwords are valid');
    });
  });
});
