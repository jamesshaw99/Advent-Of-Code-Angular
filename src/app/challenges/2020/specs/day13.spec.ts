import { year2020day13 } from '../day13';

describe('2020 day13', () => {
  let instance: year2020day13;

  beforeEach(() => {
    // Arrange
    instance = new year2020day13();
    instance.input = ['939', '7,13,x,x,59,x,31,19'];
    instance.preChallenge();
  });

  describe('part1', () => {
    it('finds the earliest bus and multiplies its ID by the wait time', () => {
      // Act
      const result = instance.part1();

      // Assert
      expect(result).toBe('Earliest bus * minutes needed to wait: 295');
    });
  });

  describe('part2', () => {
    it('finds the earliest timestamp where every bus departs at its offset', () => {
      // Act
      const result = instance.part2();

      // Assert
      expect(result).toBe('Earliest timestamp for all busses: 1068781');
    });
  });
});
