import { year2017day8 } from '../day8';

describe('2017 day8', () => {
  const officialInput = [
    'b inc 5 if a > 1',
    'a inc 1 if b < 5',
    'c dec -10 if a >= 1',
    'c inc -20 if c == 10',
  ];

  describe('part1', () => {
    it('returns the largest register value after processing all instructions', () => {
      // Arrange
      const dayInstance = new year2017day8();
      dayInstance.input = officialInput;

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Largest final register value: 1');
    });
  });

  describe('part2', () => {
    it('returns the largest value any register ever held during the run', () => {
      // Arrange
      const dayInstance = new year2017day8();
      dayInstance.input = officialInput;

      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Largest register value ever held: 10');
    });
  });
});
