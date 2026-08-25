import { year2020day25 } from '../day25';

describe('2020 day25', () => {
  let instance: year2020day25;

  beforeEach(() => {
    // Arrange
    instance = new year2020day25();
    instance.input = ['5764801', '17807724'];
    instance.preChallenge();
  });

  describe('part1', () => {
    it('derives the encryption key from the card and door public keys', () => {
      // Act
      const result = instance.part1();

      // Assert
      expect(result).toBe('14897079');
    });
  });

  describe('part2', () => {
    it('has no puzzle to solve (50th star, awarded automatically)', () => {
      // Act
      const result = instance.part2();

      // Assert
      expect(result).toBe('I Won');
    });
  });
});
