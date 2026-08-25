import { year2023day15 } from '../day15';

describe('2023 day15', () => {
  const officialInput = ['rn=1,cm-,qp=3,cm=2,qp-,pc=4,ot=9,ab=5,pc-,pc=6,ot=7'];

  describe('part1', () => {
    it('sums the HASH algorithm result for each comma-separated step', () => {
      // Arrange
      const dayInstance = new year2023day15();
      dayInstance.input = officialInput;

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Sum of hashes: 1320');
    });
  });

  describe('part2', () => {
    it('runs the HASHMAP initialization sequence and sums the total focusing power', () => {
      // Arrange
      const dayInstance = new year2023day15();
      dayInstance.input = officialInput;

      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Total focusing power: 145');
    });
  });
});
