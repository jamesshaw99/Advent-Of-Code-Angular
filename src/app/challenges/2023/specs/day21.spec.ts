import { year2023day21 } from '../day21';

describe('2023 day21', () => {
  const officialInput = [
    '...........',
    '.....###.#.',
    '.###.##..#.',
    '..#.#...#..',
    '....#.#....',
    '.##..S####.',
    '.##..#...#.',
    '.......##..',
    '.##.#.####.',
    '.##..##.##.',
    '...........',
  ];

  describe('part1', () => {
    it('counts garden plots reachable in exactly 6 steps on the bounded map', () => {
      // Arrange
      const dayInstance = new year2023day21();
      dayInstance.input = officialInput;

      // Act
      const result = (dayInstance as unknown as { countReachablePlots: (steps: number, infinite: boolean) => number })
        .countReachablePlots(6, false);

      // Assert
      expect(result).toBe(16);
    });
  });

  describe('part2', () => {
    it.each([
      [6, 16],
      [10, 50],
      [50, 1594],
      [100, 6536],
    ])('counts garden plots reachable in exactly %i steps on the infinitely repeating map', (steps, expected) => {
      // Arrange
      const dayInstance = new year2023day21();
      dayInstance.input = officialInput;

      // Act
      const result = (dayInstance as unknown as { countReachablePlots: (steps: number, infinite: boolean) => number })
        .countReachablePlots(steps, true);

      // Assert
      expect(result).toBe(expected);
    });
  });
});
