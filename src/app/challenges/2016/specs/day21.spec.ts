import { year2016day21 } from '../day21';

const SAMPLE = [
  'swap position 4 with position 0',
  'swap letter d with letter b',
  'reverse positions 0 through 4',
  'rotate left 1 step',
  'move position 1 to position 4',
  'move position 3 to position 0',
  'rotate based on position of letter b',
  'rotate based on position of letter d',
];

describe('2016 day21', () => {
  describe('scramble', () => {
    it('scrambles the AoC sample password using every instruction type', () => {
      // Arrange
      const dayInstance = new year2016day21();
      dayInstance.input = SAMPLE;

      // Act
      const result = dayInstance.scramble('abcde');

      // Assert
      expect(result).toBe('decab');
    });
  });

  describe('unscramble', () => {
    it('reverses the scramble instructions back to the original password', () => {
      // Arrange
      const dayInstance = new year2016day21();
      dayInstance.input = SAMPLE;

      // Act
      const result = dayInstance.unscramble('decab');

      // Assert
      expect(result).toBe('abcde');
    });
  });
});
