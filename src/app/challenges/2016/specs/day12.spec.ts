import { year2016day12 } from '../day12';

describe('2016 day12', () => {
  describe('part1', () => {
    it('runs the AoC sample program and leaves 42 in register a', () => {
      // Arrange
      const dayInstance = new year2016day12();
      dayInstance.input = ['cpy 41 a', 'inc a', 'inc a', 'dec a', 'jnz a 2', 'dec a'];

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Value left in register a: 42');
    });
  });

  describe('part2', () => {
    it('runs the same program with register c initialized to 1', () => {
      // Arrange
      const dayInstance = new year2016day12();
      dayInstance.input = ['cpy 41 a', 'inc a', 'inc a', 'dec a', 'jnz a 2', 'dec a'];

      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Value left in register a with register c initialized to 1: 42');
    });
  });
});
