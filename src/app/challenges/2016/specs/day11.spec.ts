import { year2016day11 } from '../day11';

describe('2016 day11', () => {
  describe('part1', () => {
    it('finds the minimum steps to bring the AoC sample facility to the top floor', () => {
      // Arrange
      const dayInstance = new year2016day11();
      dayInstance.input = [
        'The first floor contains a hydrogen-compatible microchip and a lithium-compatible microchip.',
        'The second floor contains a hydrogen generator.',
        'The third floor contains a lithium generator.',
        'The fourth floor contains nothing relevant.',
      ];

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Minimum steps to bring everything to the top floor: 11');
    });
  });
});
