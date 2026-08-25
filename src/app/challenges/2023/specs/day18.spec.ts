import { year2023day18 } from '../day18';

describe('2023 day18', () => {
  const officialInput = [
    'R 6 (#70c710)',
    'D 5 (#0dc571)',
    'L 2 (#5713f0)',
    'D 2 (#d2c081)',
    'R 2 (#59c680)',
    'D 2 (#411b91)',
    'L 5 (#8ceee2)',
    'U 2 (#caa173)',
    'L 1 (#1b58a2)',
    'U 2 (#caa171)',
    'R 2 (#7807d2)',
    'U 3 (#a77fa3)',
    'L 2 (#015232)',
    'U 2 (#7a21e3)',
  ];

  describe('part1', () => {
    it('computes the lagoon volume from the direction and distance of each instruction', () => {
      // Arrange
      const dayInstance = new year2023day18();
      dayInstance.input = officialInput;

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Cubic meters: 62');
    });
  });

  describe('part2', () => {
    it('computes the lagoon volume from the direction and distance encoded in each hex color', () => {
      // Arrange
      const dayInstance = new year2023day18();
      dayInstance.input = officialInput;

      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Cubic meters: 952408144115');
    });
  });
});
