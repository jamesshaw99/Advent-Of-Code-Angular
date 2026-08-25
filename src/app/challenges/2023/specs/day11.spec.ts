import { year2023day11 } from '../day11';

describe('2023 day11', () => {
  const officialInput = [
    '...#......',
    '.......#..',
    '#.........',
    '..........',
    '......#...',
    '.#........',
    '.........#',
    '..........',
    '.......#..',
    '#...#.....',
  ];

  let dayInstance: year2023day11;

  beforeEach(() => {
    // Arrange
    dayInstance = new year2023day11();
    dayInstance.input = officialInput;
    dayInstance.preChallenge();
  });

  describe('part1', () => {
    it('sums the shortest path between every pair of galaxies after doubling empty rows/columns', () => {
      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Sum of shortest paths: 374');
    });

    it('matches the 10x and 100x expansion examples given for this same image', () => {
      // Act
      const tenFold = dayInstance.computeTotalDistance(10);
      const hundredFold = dayInstance.computeTotalDistance(100);

      // Assert
      expect(tenFold).toBe(1030);
      expect(hundredFold).toBe(8410);
    });
  });

  describe('part2', () => {
    it('sums the shortest path between every pair of galaxies after a million-fold expansion', () => {
      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Sum of shortest paths: 82000210');
    });
  });
});
