import { year2018day19 } from '../day19';

describe('2018 day19', () => {
  let instance: year2018day19;

  beforeEach(() => {
    instance = new year2018day19();
  });

  describe('part1', () => {
    it.each([
      [
        ['#ip 0', 'seti 5 0 1', 'seti 6 0 2', 'addi 0 1 0', 'addr 1 2 3', 'setr 1 0 0', 'seti 8 0 4', 'seti 9 0 5'],
        'Register 0: 6',
      ],
    ])('runs the ip-bound program to completion', (input, expected) => {
      // Arrange
      instance.input = input;
      instance.preChallenge();

      // Act
      const result = instance.part1();

      // Assert
      expect(result).toBe(expected);
    });
  });

  describe('part2', () => {
    it.each([[['#ip 0', 'seti 1 0 1', 'seti 1 0 2', 'mulr 1 2 3'], 'Register 0: 3']])(
      'discovers the target value and sums its divisors',
      (input, expected) => {
        // Arrange
        instance.input = input;
        instance.preChallenge();

        // Act
        const result = instance.part2();

        // Assert
        expect(result).toBe(expected);
      }
    );
  });
});
