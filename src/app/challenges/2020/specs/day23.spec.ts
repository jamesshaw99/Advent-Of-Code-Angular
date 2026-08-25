import { year2020day23 } from '../day23';

describe('2020 day23', () => {
  describe('part1', () => {
    it('plays 100 moves and reports the labels clockwise from cup 1', () => {
      // Arrange
      const instance = new year2020day23();
      instance.input = ['389125467'];
      instance.preChallenge();

      // Act
      const result = instance.part1();

      // Assert
      expect(result).toBe('Labels on cups after 100 moves: 67384529');
    });
  });

  describe('part2', () => {
    it(
      'plays ten million moves with a million cups and multiplies the two cups after cup 1',
      () => {
        // Arrange
        const instance = new year2020day23();
        instance.input = ['389125467'];
        instance.preChallenge();

        // Act
        const result = instance.part2();

        // Assert
        expect(result).toBe('Product of labels after ten million moves: 149245887792');
      },
      30_000
    );
  });
});
