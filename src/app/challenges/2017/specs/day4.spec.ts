import { year2017day4 } from '../day4';

describe('2017 day4', () => {
  describe('part1', () => {
    it('counts passphrases with no duplicate words', () => {
      // Arrange
      const dayInstance = new year2017day4();
      dayInstance.input = ['aa bb cc dd ee', 'aa bb cc dd aa', 'aa bb cc dd aaa'];

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Number of valid passphrases (no duplicate words): 2');
    });
  });

  describe('part2', () => {
    it('counts passphrases with no anagram duplicate words', () => {
      // Arrange
      const dayInstance = new year2017day4();
      dayInstance.input = [
        'abcde fghij',
        'abcde xyz ecdab',
        'a ab abc abd abf abj',
        'iiii oiii ooii oooi oooo',
        'oiii ioii iioi iiio',
      ];

      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Number of valid passphrases (no anagram duplicates): 3');
    });
  });
});
