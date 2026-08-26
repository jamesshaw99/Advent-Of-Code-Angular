import { year2021day23 } from '../day23';

describe('2021 day23', () => {
  const officialInput = [
    '#############',
    '#...........#',
    '###B#C#B#D###',
    '  #A#D#C#A#',
    '  #########',
  ];

  let dayInstance: year2021day23;

  beforeEach(() => {
    // Arrange
    dayInstance = new year2021day23();
    dayInstance.input = officialInput;
    dayInstance.preChallenge();
  });

  describe('part1', () => {
    it('finds the least energy required to organize the amphipods', () => {
      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Least energy required: 12521');
    });
  });

  describe('part2', () => {
    it('finds the least energy required to organize the amphipods in the unfolded diagram', () => {
      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Least energy required: 44169');
    });
  });
});
