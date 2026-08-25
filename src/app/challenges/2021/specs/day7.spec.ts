import { year2021day7 } from '../day7';

describe('2021 day7', () => {
  const officialInput = ['16,1,2,0,4,2,7,1,2,14'];

  let dayInstance: year2021day7;

  beforeEach(() => {
    // Arrange
    dayInstance = new year2021day7();
    dayInstance.input = officialInput;
    dayInstance.preChallenge();
  });

  describe('part1', () => {
    it('finds the cheapest alignment position at a constant fuel rate', () => {
      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Fuel: 37');
    });
  });

  describe('part2', () => {
    it('finds the cheapest alignment position at a triangular fuel rate', () => {
      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Fuel: 168');
    });
  });
});
