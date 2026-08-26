import { year2018day21 } from '../day21';

describe('2018 day21', () => {
  let instance: year2018day21;

  beforeEach(() => {
    instance = new year2018day21();
    instance.input = ['#ip 5', 'seti 3 0 4', 'eqrr 4 0 5'];
    instance.preChallenge();
  });

  describe('part1', () => {
    it('finds the first register 0 value that halts the program', () => {
      // Act
      const result = instance.part1();

      // Assert
      expect(result).toBe('Register 0: 3');
    });
  });

  describe('part2', () => {
    it('finds the last register 0 value that halts the program before candidates repeat', () => {
      // Act
      const result = instance.part2();

      // Assert
      expect(result).toBe('Register 0: 3');
    });
  });

  describe('part1 with a decoy comparison before the real one', () => {
    it('skips an earlier eqrr instruction that does not compare against register 0', () => {
      // Arrange
      instance.input = ['#ip 5', 'seti 1 0 1', 'seti 2 0 2', 'eqrr 1 2 3', 'seti 3 0 4', 'eqrr 4 0 5'];
      instance.preChallenge();

      // Act
      const result = instance.part1();

      // Assert
      expect(result).toBe('Register 0: 3');
    });
  });
});
