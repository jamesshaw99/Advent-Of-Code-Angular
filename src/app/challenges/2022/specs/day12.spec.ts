import { year2022day12 } from '../day12';

describe('2022 day12', () => {
  const officialInput = [
    'Sabqponm',
    'abcryxxl',
    'accszExk',
    'acctuvwj',
    'abdefghi',
  ];

  let dayInstance: year2022day12;

  beforeEach(() => {
    // Arrange
    dayInstance = new year2022day12();
    dayInstance.input = officialInput;
  });

  describe('part1', () => {
    it('finds the fewest steps from S to E', () => {
      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Fewest steps to signal: 31');
    });
  });

  describe('part2', () => {
    it('finds the fewest steps from any lowest elevation point to E', () => {
      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Fewest steps from any lowest point: 29');
    });
  });
});
