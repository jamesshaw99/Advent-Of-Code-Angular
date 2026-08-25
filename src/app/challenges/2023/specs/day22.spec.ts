import { year2023day22 } from '../day22';

describe('2023 day22', () => {
  const officialInput = [
    '1,0,1~1,2,1',
    '0,0,2~2,0,2',
    '0,2,3~2,2,3',
    '0,0,4~0,2,4',
    '2,0,5~2,2,5',
    '0,1,6~2,1,6',
    '1,1,8~1,1,9',
  ];

  describe('part1', () => {
    it('counts bricks that could be safely disintegrated once the stack settles', () => {
      // Arrange
      const dayInstance = new year2023day22();
      dayInstance.input = officialInput;

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Safe to disintegrate: 5');
    });
  });

  describe('part2', () => {
    it('sums the number of other bricks that would fall for each disintegrated brick', () => {
      // Arrange
      const dayInstance = new year2023day22();
      dayInstance.input = officialInput;

      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Total bricks that would fall: 7');
    });
  });
});
