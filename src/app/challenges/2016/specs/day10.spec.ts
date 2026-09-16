import { year2016day10 } from '../day10';

const SAMPLE = [
  'value 5 goes to bot 2',
  'bot 2 gives low to bot 1 and high to bot 0',
  'value 3 goes to bot 1',
  'bot 1 gives low to output 1 and high to bot 0',
  'bot 0 gives low to output 2 and high to output 0',
  'value 2 goes to bot 2',
];

describe('2016 day10', () => {
  describe('simulate', () => {
    it('identifies the bot that compares a chosen low/high pair of values', () => {
      // Arrange
      const dayInstance = new year2016day10();
      dayInstance.input = SAMPLE;

      // Act
      const result = dayInstance.simulate(2, 5);

      // Assert
      expect(result.comparingBot).toBe(2);
    });

    it('routes the final chip values to the correct outputs', () => {
      // Arrange
      const dayInstance = new year2016day10();
      dayInstance.input = SAMPLE;

      // Act
      const result = dayInstance.simulate();

      // Assert
      expect(result.outputs.get(0)).toBe(5);
      expect(result.outputs.get(1)).toBe(2);
      expect(result.outputs.get(2)).toBe(3);
    });
  });

  describe('part2', () => {
    it('multiplies the values sent to outputs 0, 1, and 2', () => {
      // Arrange
      const dayInstance = new year2016day10();
      dayInstance.input = SAMPLE;

      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Product of outputs 0, 1, and 2: 30');
    });
  });
});
