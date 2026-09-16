import { parseAssembunny, runAssembunny } from '../assembunny';

describe('assembunny', () => {
  describe('runAssembunny', () => {
    it('runs the AoC 2016 day12 sample program', () => {
      // Arrange
      const instructions = parseAssembunny(['cpy 41 a', 'inc a', 'inc a', 'dec a', 'jnz a 2', 'dec a']);

      // Act
      const result = runAssembunny(instructions, { a: 0, b: 0, c: 0, d: 0 });

      // Assert
      expect(result['a']).toBe(42);
    });

    it('supports tgl toggling inc/dec and jnz/cpy per the day23 rules', () => {
      // Arrange
      const instructions = parseAssembunny(['cpy 2 a', 'tgl a', 'tgl a', 'tgl a', 'cpy 1 a', 'dec a', 'dec a']);

      // Act
      const result = runAssembunny(instructions, { a: 0, b: 0, c: 0, d: 0 });

      // Assert
      expect(result['a']).toBe(3);
    });

    it('collects out values via the callback and stops once maxOutputs is reached', () => {
      // Arrange
      const instructions = parseAssembunny(['cpy 0 a', 'out a', 'inc a', 'out a', 'inc a', 'out a', 'jnz 1 -4']);
      const outputs: number[] = [];

      // Act
      runAssembunny(instructions, { a: 0, b: 0, c: 0, d: 0 }, value => outputs.push(value), 4);

      // Assert
      expect(outputs).toEqual([0, 1, 2, 3]);
    });
  });

  describe('parseAssembunny', () => {
    it('parses register and immediate operands', () => {
      // Arrange
      const lines = ['cpy 5 a', 'jnz a -1'];

      // Act
      const result = parseAssembunny(lines);

      // Assert
      expect(result).toEqual([
        { opcode: 'cpy', operands: [{ value: 5 }, { register: 'a' }] },
        { opcode: 'jnz', operands: [{ register: 'a' }, { value: -1 }] },
      ]);
    });
  });
});
