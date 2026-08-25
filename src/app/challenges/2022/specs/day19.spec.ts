import { year2022day19 } from '../day19';

describe('2022 day19', () => {
  const officialInput = [
    'Blueprint 1: Each ore robot costs 4 ore. Each clay robot costs 2 ore. Each obsidian robot costs 3 ore and 14 clay. Each geode robot costs 2 ore and 7 obsidian.',
    'Blueprint 2: Each ore robot costs 2 ore. Each clay robot costs 3 ore. Each obsidian robot costs 3 ore and 8 clay. Each geode robot costs 3 ore and 12 obsidian.',
  ];

  let dayInstance: year2022day19;

  beforeEach(() => {
    // Arrange
    dayInstance = new year2022day19();
    dayInstance.input = officialInput;
  });

  describe('part1', () => {
    it('sums the quality level of every blueprint after 24 minutes', () => {
      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Sum of quality levels: 33');
    });
  });

  describe('part2', () => {
    it('multiplies the max geodes of the first three blueprints after 32 minutes', () => {
      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Product of max geodes: 3472');
    });
  });
});
