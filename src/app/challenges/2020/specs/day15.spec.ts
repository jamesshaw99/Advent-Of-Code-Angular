import { year2020day15 } from '../day15';

describe('2020 day15', () => {
  describe('part1', () => {
    it('finds the 2020th number spoken', () => {
      // Arrange
      const instance = new year2020day15();
      instance.input = ['0,3,6'];
      instance.preChallenge();

      // Act
      const result = instance.part1();

      // Assert
      expect(result).toBe('The 2020th number spoken is: 436');
    });
  });

  describe('part2', () => {
    it(
      'finds the 30000000th number spoken',
      () => {
        // Arrange
        const instance = new year2020day15();
        instance.input = ['0,3,6'];
        instance.preChallenge();

        // Act
        const result = instance.part2();

        // Assert
        expect(result).toBe('The 30000000th number spoken is: 175594');
      },
      30_000
    );
  });
});
