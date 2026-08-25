import { year2023day24 } from '../day24';

describe('2023 day24', () => {
  const officialInput = [
    '19, 13, 30 @ -2,  1, -2',
    '18, 19, 22 @ -1, -1, -2',
    '20, 25, 34 @ -2, -2, -4',
    '12, 31, 28 @ -1, -2, -1',
    '20, 19, 15 @  1, -5, -3',
  ];

  describe('part1', () => {
    it('counts hailstone path pairs that cross within the test area', () => {
      // Arrange
      const dayInstance = new year2023day24();
      dayInstance.input = officialInput;

      // Act
      const result = (dayInstance as unknown as { countIntersections: (min: number, max: number) => number })
        .countIntersections(7, 27);

      // Assert
      expect(result).toBe(2);
    });
  });

  describe('part2', () => {
    it('finds the thrown rock position that hits every hailstone', () => {
      // Arrange
      const dayInstance = new year2023day24();
      dayInstance.input = officialInput;

      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Sum of coordinates: 47');
    });
  });
});
