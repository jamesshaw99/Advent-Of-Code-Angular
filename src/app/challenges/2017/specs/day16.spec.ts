import { year2017day16 } from '../day16';

describe('2017 day16', () => {
  describe('dance', () => {
    it('applies spin, exchange, and partner moves once to a 5-program lineup', () => {
      // Arrange
      const dayInstance = new year2017day16();
      const startOrder = ['a', 'b', 'c', 'd', 'e'];
      const moves = 's1,x3/4,pe/b'.split(',');

      // Act
      const result = dayInstance.dance(startOrder, moves);

      // Assert
      expect(result.join('')).toBe('baedc');
    });
  });

  describe('danceNTimes', () => {
    it('applies the move sequence twice in a row to a 5-program lineup', () => {
      // Arrange
      const dayInstance = new year2017day16();
      const startOrder = ['a', 'b', 'c', 'd', 'e'];
      const moves = 's1,x3/4,pe/b'.split(',');

      // Act
      const result = dayInstance.danceNTimes(startOrder, moves, 2);

      // Assert
      expect(result.join('')).toBe('ceadb');
    });
  });

  describe('part1', () => {
    it('returns the lineup after dancing once with the 16-program starting order', () => {
      // Arrange
      const dayInstance = new year2017day16();
      dayInstance.input = ['s1,x3/4,pe/b'];

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Final program order after one dance: paedcbfghijklmno');
    });
  });

  describe('part2', () => {
    it('returns the lineup after dancing twice using cycle detection', () => {
      // Arrange
      const dayInstance = new year2017day16();
      dayInstance.input = ['s1,x3/4,pe/b'];

      // Act
      const result = dayInstance.danceNTimes('abcdefghijklmnop'.split(''), dayInstance.input[0].split(','), 2);

      // Assert
      expect(result.join('')).toBe('opadbcefghijklmn');
    });
  });
});
