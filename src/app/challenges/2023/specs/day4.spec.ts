import { year2023day4 } from '../day4';

describe('2023 day4', () => {
  const officialInput = [
    'Card 1: 41 48 83 86 17 | 83 86  6 31 17  9 48 53',
    'Card 2: 13 32 20 16 61 | 61 30 68 82 17 32 24 19',
    'Card 3:  1 21 53 59 44 | 69 82 63 72 16 21 14  1',
    'Card 4: 41 92 73 84 69 | 59 84 76 51 58  5 54 83',
    'Card 5: 87 83 26 28 32 | 88 30 70 12 93 22 82 36',
    'Card 6: 31 18 13 56 72 | 74 77 10 23 35 67 36 11',
  ];

  describe('part1', () => {
    it('sums the points won by each scratchcard', () => {
      // Arrange
      const dayInstance = new year2023day4();
      dayInstance.input = officialInput;

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Total points: 13');
    });
  });

  describe('part2', () => {
    it('counts the total scratchcards after winning copies cascade', () => {
      // Arrange
      const dayInstance = new year2023day4();
      dayInstance.input = officialInput;

      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Total number of cards: 30');
    });
  });
});
