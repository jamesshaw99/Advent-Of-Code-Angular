import { year2022day24 } from '../day24';

describe('2022 day24', () => {
  const officialInput = [
    '#.######',
    '#>>.<^<#',
    '#.<..<<#',
    '#>v.><>#',
    '#<^v^^v#',
    '######.#',
  ];

  let dayInstance: year2022day24;

  beforeEach(() => {
    // Arrange
    dayInstance = new year2022day24();
    dayInstance.input = officialInput;
  });

  describe('part1', () => {
    it('finds the fewest minutes needed to reach the goal avoiding blizzards', () => {
      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Fewest minutes to reach the goal: 18');
    });
  });

  describe('part2', () => {
    it('finds the fewest minutes for the full there-back-there trip', () => {
      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Fewest minutes for the full trip: 54');
    });
  });
});
