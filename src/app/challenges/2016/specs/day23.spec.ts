import { year2016day23 } from '../day23';

describe('2016 day23', () => {
  describe('runProgram', () => {
    it('runs the AoC sample program using tgl to toggle inc/dec and jnz/cpy', () => {
      // Arrange
      const dayInstance = new year2016day23();
      const program = ['cpy 2 a', 'tgl a', 'tgl a', 'tgl a', 'cpy 1 a', 'dec a', 'dec a'];

      // Act
      const result = dayInstance.runProgram(program, 0);

      // Assert
      expect(result).toBe(3);
    });

    it('optimizes the multiply-via-repeated-increment loop idiom without changing the result', () => {
      // Arrange
      const dayInstance = new year2016day23();
      const program = ['cpy 5 c', 'inc a', 'dec c', 'jnz c -2', 'dec d', 'jnz d -5'];

      // Act
      const result = dayInstance.runProgram(['cpy 3 d', ...program], 0);

      // Assert
      expect(result).toBe(15);
    });
  });

  describe('part1', () => {
    it('runs the safe cracking program starting with register a set to 7', () => {
      // Arrange
      const dayInstance = new year2016day23();
      dayInstance.input = ['cpy 2 a', 'tgl a', 'tgl a', 'tgl a', 'cpy 1 a', 'dec a', 'dec a'];

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Value left in register a with the safe cracking program: 3');
    });
  });
});
