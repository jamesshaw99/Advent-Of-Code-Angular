import { year2017day24 } from '../day24';

describe('2017 day24', () => {
  const sampleComponents = [
    '0/2',
    '2/2',
    '2/3',
    '3/4',
    '3/5',
    '0/1',
    '10/1',
    '9/10',
  ];

  describe('part1', () => {
    it('finds the strongest possible bridge for the official sample components', () => {
      // Arrange
      const dayInstance = new year2017day24();
      dayInstance.input = sampleComponents;

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Strength of the strongest bridge: 31');
    });
  });

  describe('part2', () => {
    it('finds the strength of the longest possible bridge for the official sample components', () => {
      // Arrange
      const dayInstance = new year2017day24();
      dayInstance.input = sampleComponents;

      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Strength of the strongest longest bridge: 19');
    });
  });
});
