import { year2021day9 } from '../day9';

describe('2021 day9', () => {
  const officialInput = [
    '2199943210',
    '3987894921',
    '9856789892',
    '8767896789',
    '9899965678',
  ];

  let dayInstance: year2021day9;

  beforeEach(() => {
    // Arrange
    dayInstance = new year2021day9();
    dayInstance.input = officialInput;
    dayInstance.preChallenge();
  });

  describe('part1', () => {
    it('sums the risk levels of all low points', () => {
      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Total risk: 15');
    });
  });

  describe('part2', () => {
    it('multiplies together the sizes of the three largest basins', () => {
      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Product of the three largest basins: 1134');
    });
  });
});
