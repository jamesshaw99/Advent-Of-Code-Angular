import { year2021day15 } from '../day15';

describe('2021 day15', () => {
  const officialInput = [
    '1163751742',
    '1381373672',
    '2136511328',
    '3694931569',
    '7463417111',
    '1319128137',
    '1359912421',
    '3125421639',
    '1293138521',
    '2311944581',
  ];

  let dayInstance: year2021day15;

  beforeEach(() => {
    // Arrange
    dayInstance = new year2021day15();
    dayInstance.input = officialInput;
    dayInstance.preChallenge();
  });

  describe('part1', () => {
    it('finds the lowest total risk path across the given grid', () => {
      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Lowest total risk: 40');
    });
  });

  describe('part2', () => {
    it('finds the lowest total risk path across the grid tiled 5x5', () => {
      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Lowest total risk: 315');
    });
  });
});
