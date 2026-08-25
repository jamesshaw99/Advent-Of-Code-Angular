import { year2023day17 } from '../day17';

describe('2023 day17', () => {
  const officialInput = [
    '2413432311323',
    '3215453535623',
    '3255245654254',
    '3446585845452',
    '4546657867536',
    '1438598798454',
    '4457876987766',
    '3637877979653',
    '4654967986887',
    '4564679986453',
    '1224686865563',
    '2546548887735',
    '4322674655533',
  ];

  describe('part1', () => {
    it('finds the least heat loss for a crucible limited to 3 consecutive blocks', () => {
      // Arrange
      const dayInstance = new year2023day17();
      dayInstance.input = officialInput;

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Least heat loss: 102');
    });
  });

  describe('part2', () => {
    it('finds the least heat loss for an ultra crucible needing 4-10 consecutive blocks', () => {
      // Arrange
      const dayInstance = new year2023day17();
      dayInstance.input = officialInput;

      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Least heat loss: 94');
    });
  });
});
