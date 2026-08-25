import { year2022day20 } from '../day20';

describe('2022 day20', () => {
  const officialInput = ['1', '2', '-3', '3', '-2', '0', '4'];

  let dayInstance: year2022day20;

  beforeEach(() => {
    // Arrange
    dayInstance = new year2022day20();
    dayInstance.input = officialInput;
  });

  describe('part1', () => {
    it('sums the grove coordinates after mixing once', () => {
      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Sum of grove coordinates: 3');
    });
  });

  describe('part2', () => {
    it('sums the grove coordinates after applying the decryption key and mixing 10 times', () => {
      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Sum of grove coordinates: 1623178306');
    });
  });
});
