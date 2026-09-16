import { year2016day25 } from '../day25';

const PROGRAM = [
  'cpy a b',
  'dec b',
  'dec b',
  'dec b',
  'jnz b 4',
  'out 0',
  'out 1',
  'jnz 1 -2',
  'out 1',
  'jnz 1 -1',
];

describe('2016 day25', () => {
  describe('producesClockSignal', () => {
    it('recognizes an initial value that produces an alternating 0/1 output', () => {
      // Arrange
      const dayInstance = new year2016day25();

      // Act
      const result = dayInstance.producesClockSignal(PROGRAM, 3);

      // Assert
      expect(result).toBe(true);
    });

    it('rejects an initial value whose output breaks the alternating pattern', () => {
      // Arrange
      const dayInstance = new year2016day25();

      // Act
      const result = dayInstance.producesClockSignal(PROGRAM, 5);

      // Assert
      expect(result).toBe(false);
    });
  });

  describe('findLowestClockValue', () => {
    it('finds the lowest initial value of a that produces the clock signal', () => {
      // Arrange
      const dayInstance = new year2016day25();

      // Act
      const result = dayInstance.findLowestClockValue(PROGRAM);

      // Assert
      expect(result).toBe(3);
    });
  });

  describe('part1', () => {
    it('reports the lowest initial value using the program from input', () => {
      // Arrange
      const dayInstance = new year2016day25();
      dayInstance.input = PROGRAM;

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Lowest positive initial value for register a that produces the clock signal: 3');
    });
  });
});
