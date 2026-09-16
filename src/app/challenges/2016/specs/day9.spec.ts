import { year2016day9 } from '../day9';

describe('2016 day9', () => {
  describe('part1', () => {
    it.each([
      ['ADVENT', 6],
      ['A(1x5)BC', 7],
      ['(3x3)XYZ', 9],
      ['A(2x2)BCD(2x2)EFG', 11],
      ['(6x1)(1x3)A', 6],
      ['X(8x2)(3x3)ABCY', 18],
    ])('decompresses "%s" to length %i without expanding nested markers', (input, expectedLength) => {
      // Arrange
      const dayInstance = new year2016day9();
      dayInstance.input = [input];

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe(`Decompressed length: ${expectedLength}`);
    });
  });

  describe('part2', () => {
    it.each([
      ['(3x3)XYZ', 9],
      ['X(8x2)(3x3)ABCY', 20],
      ['(27x12)(20x12)(13x14)(7x10)(1x12)A', 241920],
      ['(25x3)(3x3)ABC(2x3)XY(1x3)Z(14x3)(3x3)cat(2x3)at(1x3)GO', 87],
    ])('decompresses "%s" to length %i, recursively expanding nested markers', (input, expectedLength) => {
      // Arrange
      const dayInstance = new year2016day9();
      dayInstance.input = [input];

      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe(`Decompressed length using format version two: ${expectedLength}`);
    });
  });
});
