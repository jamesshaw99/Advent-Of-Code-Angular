import { year2022day9 } from '../day9';

describe('2022 day9', () => {
  describe('part1', () => {
    it('counts positions visited by the tail of a 2-knot rope', () => {
      // Arrange
      const dayInstance = new year2022day9();
      dayInstance.input = [
        'R 4',
        'U 4',
        'L 3',
        'D 1',
        'R 4',
        'D 1',
        'L 5',
        'R 2',
      ];

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Tail visited positions: 13');
    });
  });

  describe('part2', () => {
    it('counts positions visited by the tail of a 10-knot rope', () => {
      // Arrange
      const dayInstance = new year2022day9();
      dayInstance.input = [
        'R 5',
        'U 8',
        'L 8',
        'D 3',
        'R 17',
        'D 10',
        'L 25',
        'U 20',
      ];

      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Tail visited positions: 36');
    });
  });
});
