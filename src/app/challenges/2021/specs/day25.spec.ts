import { year2021day25 } from '../day25';

describe('2021 day25', () => {
  const officialInput = [
    'v...>>.vv>',
    '.vv>>.vv..',
    '>>.>v>...v',
    '>>v>>.>.v.',
    'v>v.vv.v..',
    '>.>>..v...',
    '.vv..>.>v.',
    'v.v..>>v.v',
    '....v..v.>',
  ];

  let dayInstance: year2021day25;

  beforeEach(() => {
    // Arrange
    dayInstance = new year2021day25();
    dayInstance.input = officialInput;
    dayInstance.preChallenge();
  });

  describe('part1', () => {
    it('finds the first step on which no sea cucumbers move', () => {
      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('First step with no movement: 58');
    });
  });

  describe('part2', () => {
    it('returns the free star message', () => {
      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('I Won');
    });
  });
});
