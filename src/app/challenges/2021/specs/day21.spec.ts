import { year2021day21 } from '../day21';

describe('2021 day21', () => {
  const officialInput = ['Player 1 starting position: 4', 'Player 2 starting position: 8'];

  let dayInstance: year2021day21;

  beforeEach(() => {
    // Arrange
    dayInstance = new year2021day21();
    dayInstance.input = officialInput;
    dayInstance.preChallenge();
  });

  describe('part1', () => {
    it('finds the losing score multiplied by the total number of dice rolls', () => {
      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Losing score times dice rolls: 739785');
    });
  });

  describe('part2', () => {
    it('finds the largest number of universes either player wins in', () => {
      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Most universe wins: 444356092776315');
    });
  });
});
