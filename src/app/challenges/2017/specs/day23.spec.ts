import { year2017day23 } from '../day23';

describe('2017 day23', () => {
  describe('part1', () => {
    /**
     * AoC provides no official worked example for day23, so this is a small hand-traced
     * custom program instead: registers start a=0,b=0. `set a 3` -> a=3. `set b 1` -> b=1.
     * `mul b 2` -> b=2 (mul count 1). `sub a 1` -> a=2. `jnz a -2` jumps back to `mul b 2`
     * since a is non-zero -> b=4 (mul count 2). `sub a 1` -> a=1. `jnz a -2` jumps again ->
     * `mul b 2` -> b=8 (mul count 3). `sub a 1` -> a=0. `jnz a -2` does not jump since a=0,
     * so the program falls off the end. Expected mul-count = 3.
     */
    it('counts mul invocations in a hand-traced custom program (no official sample exists)', () => {
      // Arrange
      const dayInstance = new year2017day23();
      dayInstance.input = [
        'set a 3',
        'set b 1',
        'mul b 2',
        'sub a 1',
        'jnz a -2',
      ];

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Number of mul instructions invoked: 3');
    });
  });

  describe('countNonPrimesInRange', () => {
    it('counts non-primes among 2, 19, 36 when stepping from 2 to 50 by 17', () => {
      // Arrange
      const dayInstance = new year2017day23();

      // Act
      const result = dayInstance.countNonPrimesInRange(2, 50, 17);

      // Assert
      expect(result).toBe(1);
    });
  });
});
