import { year2026day1 } from '../day1';
import { countOccurrences } from '../../../helpers/collections';

describe('2026 day 1', () => {
  let instance: year2026day1;
  const input: string[] = [
    '57', '57', '55', '57', '76', '78', '57', '45', '43', '78', '43',
    '76', '43', '78', '57', '45', '57', '76', '43', '43', '76',
  ];

  beforeEach(() => {
    instance = new year2026day1();
    instance.input = input;
    instance.preChallenge();
  });

  describe('preChallenge', () => {
    it('should parse each line into a numeric ID', () => {
      // Assert
      expect(instance.ids.length).toBe(21);
      expect(instance.ids[0]).toBe(57);
      expect(instance.ids[20]).toBe(76);
    });

    it('should skip blank lines', () => {
      // Arrange
      instance.input = ['1', '', '2', '  '];

      // Act
      instance.preChallenge();

      // Assert
      expect(instance.ids).toEqual([1, 2]);
    });
  });

  describe('challenges', () => {
    it('should multiply the three most common IDs in part 1', () => {
      // Act
      const result = instance.part1();

      // Assert
      expect(result).toBe('Product of the three most common IDs is 186276');
    });

    it('should multiply the three least common IDs in part 2', () => {
      // Act
      const result = instance.part2();

      // Assert
      expect(result).toBe('Product of the three least common IDs is 193050');
    });
  });

  describe('countOccurrences', () => {
    it('should count how often each ID appears', () => {
      // Act
      const result = countOccurrences(instance.ids);

      // Assert
      expect(Object.fromEntries(result)).toEqual({ 57: 6, 43: 5, 76: 4, 78: 3, 45: 2, 55: 1 });
    });
  });

  describe('topN', () => {
    it('should return the most common IDs in descending order of count', () => {
      // Arrange
      const counts = countOccurrences(instance.ids);

      // Act
      const result = instance.topN(counts, 3);

      // Assert
      expect(result).toEqual([57, 43, 76]);
    });

    it('should break ties by choosing the lower ID first', () => {
      // Arrange
      const counts = new Map<number, number>([[9, 2], [3, 2], [5, 1]]);

      // Act
      const result = instance.topN(counts, 2);

      // Assert
      expect(result).toEqual([3, 9]);
    });
  });

  describe('bottomN', () => {
    it('should return the least common IDs in ascending order of count', () => {
      // Arrange
      const counts = countOccurrences(instance.ids);

      // Act
      const result = instance.bottomN(counts, 3);

      // Assert
      expect(result).toEqual([55, 45, 78]);
    });

    it('should break ties by choosing the lower ID first', () => {
      // Arrange
      const counts = new Map<number, number>([[9, 1], [3, 1], [5, 2]]);

      // Act
      const result = instance.bottomN(counts, 2);

      // Assert
      expect(result).toEqual([3, 9]);
    });
  });
});
