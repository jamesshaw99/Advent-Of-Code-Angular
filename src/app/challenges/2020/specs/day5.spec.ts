import { year2020day5 } from '../day5';

describe('2020 day5', () => {
  let instance: year2020day5;

  beforeEach(() => {
    instance = new year2020day5();
  });

  describe('part1', () => {
    it('decodes boarding passes and reports the highest seat ID', () => {
      // Arrange
      instance.input = ['FBFBBFFRLR', 'BFFFBBFRRR', 'FFFBBBFRRR', 'BBFFBBFRLL'];
      instance.preChallenge();

      // Act
      const result = instance.part1();

      // Assert
      expect(result).toBe('Highest seat ID: 820');
    });
  });

  describe('part2', () => {
    it('finds the single missing seat ID whose neighbours are both present', () => {
      // Arrange
      instance.input = ['FFFFFFBLRL', 'FFFFFFBLRR', 'FFFFFFBRLR', 'FFFFFFBRRL'];
      instance.preChallenge();

      // Act
      const result = instance.part2();

      // Assert
      expect(result).toBe('Id of my seat: 12');
    });
  });
});
