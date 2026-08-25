import { year2024day20 } from '../day20';

describe('2024 day20', () => {
  let instance: year2024day20;

  const input: string[] = [
    '###############',
    '#...#...#.....#',
    '#.#.#.#.#.###.#',
    '#S#...#.#.#...#',
    '#######.#.#.###',
    '#######.#.#...#',
    '#######.#.###.#',
    '###..E#...#...#',
    '###.#######.###',
    '#...###...#...#',
    '#.#####.#.###.#',
    '#.#...#.#.#...#',
    '#.#.#.#.#.#.###',
    '#...#...#...###',
    '###############',
  ];

  beforeEach(() => {
    instance = new year2024day20();
    instance.input = input;
    instance.preChallenge();
  });

  describe('preChallenge', () => {
    it('should locate the start position and compute distances along the track', () => {
      // Assert
      expect(instance.startRow).toBe(3);
      expect(instance.startCol).toBe(1);
      expect(instance.distanceFromStart[3][1]).toBe(0);
      expect(instance.distanceFromStart[2][2]).toBe(-1);
    });
  });

  describe('countCheatsWithMinimumSavings', () => {
    it.each([
      { description: 'should count every cheat that saves at least 2 picoseconds', minimumSavings: 2, maxCheatLength: undefined, expected: 44 },
      { description: 'should count only the largest cheats when the threshold is high', minimumSavings: 50, maxCheatLength: undefined, expected: 1 },
      { description: 'should count cheats saving at least 20 picoseconds', minimumSavings: 20, maxCheatLength: undefined, expected: 5 },
      { description: 'should count 20-picosecond cheats saving at least 50 picoseconds', minimumSavings: 50, maxCheatLength: 20, expected: 285 },
    ])('$description', ({ minimumSavings, maxCheatLength, expected }) => {
      // Act
      const result = maxCheatLength === undefined
        ? instance.countCheatsWithMinimumSavings(minimumSavings)
        : instance.countCheatsWithMinimumSavings(minimumSavings, maxCheatLength);

      // Assert
      expect(result).toBe(expected);
    });
  });

  describe('challenges (part2)', () => {
    it('should report 0 cheats saving at least 100 picoseconds on this tiny track', () => {
      // Act
      const result = instance.part2();

      // Assert
      expect(result).toBe(
        'Cheats saving at least 100 picoseconds with up to 20-picosecond cheats: 0'
      );
    });
  });
});
