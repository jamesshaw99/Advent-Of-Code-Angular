import { year2020day6 } from '../day6';

describe('2020 day6', () => {
  let instance: year2020day6;

  beforeEach(() => {
    // Arrange
    instance = new year2020day6();
    instance.input = [
      'abc',
      '',
      'a',
      'b',
      'c',
      '',
      'ab',
      'ac',
      '',
      'a',
      'a',
      'a',
      'a',
      '',
      'b',
    ];
    instance.preChallenge();
  });

  describe('part1', () => {
    it('sums the count of questions anyone in each group answered yes to', () => {
      // Act
      const result = instance.part1();

      // Assert
      expect(result).toBe("Total count of questions answered 'yes': 11");
    });
  });

  describe('part2', () => {
    it('sums the count of questions everyone in each group answered yes to', () => {
      // Act
      const result = instance.part2();

      // Assert
      expect(result).toBe("Total count of questions everyone answered 'yes': 6");
    });
  });
});
