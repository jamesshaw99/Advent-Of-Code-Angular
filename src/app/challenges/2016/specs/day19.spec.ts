import { year2016day19 } from '../day19';

describe('2016 day19', () => {
  describe('part1', () => {
    it('finds the winning elf for the AoC sample of 5 elves', () => {
      // Arrange
      const dayInstance = new year2016day19();
      dayInstance.input = ['5'];

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Elf that gets all the presents: 3');
    });
  });

  describe('part2', () => {
    it('finds the winning elf when stealing from across the circle for the AoC sample of 5 elves', () => {
      // Arrange
      const dayInstance = new year2016day19();
      dayInstance.input = ['5'];

      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Elf that gets all the presents when stealing from across the circle: 2');
    });
  });
});
