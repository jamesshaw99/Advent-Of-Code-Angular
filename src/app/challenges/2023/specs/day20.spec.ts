import { year2023day20 } from '../day20';

describe('2023 day20', () => {
  describe('part1', () => {
    it('multiplies total low and high pulses across 1000 presses for the simple example', () => {
      // Arrange
      const dayInstance = new year2023day20();
      dayInstance.input = [
        'broadcaster -> a, b, c',
        '%a -> b',
        '%b -> c',
        '%c -> inv',
        '&inv -> a',
      ];

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Low x High: 32000000');
    });

    it('multiplies total low and high pulses across 1000 presses for the conjunction example', () => {
      // Arrange
      const dayInstance = new year2023day20();
      dayInstance.input = [
        'broadcaster -> a',
        '%a -> inv, con',
        '&inv -> b',
        '%b -> con',
        '&con -> output',
      ];

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Low x High: 11687500');
    });
  });

  describe('part2', () => {
    it('counts the fewest presses until the conjunction feeding rx sends a low pulse', () => {
      // Arrange
      const dayInstance = new year2023day20();
      dayInstance.input = [
        'broadcaster -> a',
        '%a -> con',
        '&con -> rx',
      ];

      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Fewest button presses: 1');
    });
  });
});
