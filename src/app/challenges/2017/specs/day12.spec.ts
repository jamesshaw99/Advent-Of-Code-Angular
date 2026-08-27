import { year2017day12 } from '../day12';

describe('2017 day12', () => {
  const officialInput = [
    '0 <-> 2',
    '1 <-> 1',
    '2 <-> 0, 3, 4',
    '3 <-> 2, 4',
    '4 <-> 2, 3, 6',
    '5 <-> 6',
    '6 <-> 4, 5',
  ];

  describe('part1', () => {
    it('returns the number of programs in the group containing program 0', () => {
      // Arrange
      const dayInstance = new year2017day12();
      dayInstance.input = officialInput;

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Number of programs in the group containing program 0: 6');
    });
  });

  describe('part2', () => {
    it('returns the total number of distinct groups', () => {
      // Arrange
      const dayInstance = new year2017day12();
      dayInstance.input = officialInput;

      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Total number of distinct groups: 2');
    });
  });
});
