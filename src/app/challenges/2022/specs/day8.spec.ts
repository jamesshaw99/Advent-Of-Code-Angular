import { year2022day8 } from '../day8';

describe('2022 day8', () => {
  const officialInput = [
    '30373',
    '25512',
    '65332',
    '33549',
    '35390',
  ];

  let dayInstance: year2022day8;

  beforeEach(() => {
    // Arrange
    dayInstance = new year2022day8();
    dayInstance.input = officialInput;
  });

  describe('part1', () => {
    it('counts trees visible from outside the grid', () => {
      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Visible trees: 21');
    });
  });

  describe('part2', () => {
    it('finds the highest scenic score among all trees', () => {
      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Highest scenic score: 8');
    });
  });
});
