import { year2016day15 } from '../day15';

describe('2016 day15', () => {
  describe('part1', () => {
    it('finds the first time the capsule falls through every disc in the AoC sample', () => {
      // Arrange
      const dayInstance = new year2016day15();
      dayInstance.input = [
        'Disc #1 has 5 positions; at time=0, it is at position 4.',
        'Disc #2 has 2 positions; at time=0, it is at position 1.',
      ];

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('First time the capsule falls through every disc: 5');
    });
  });

  describe('part2', () => {
    it('finds the first time when an extra 11-position disc is appended', () => {
      // Arrange
      const dayInstance = new year2016day15();
      dayInstance.input = [
        'Disc #1 has 5 positions; at time=0, it is at position 4.',
        'Disc #2 has 2 positions; at time=0, it is at position 1.',
      ];

      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('First time with an extra disc added: 85');
    });
  });
});
