import { year2016day3 } from '../day3';

describe('2016 day3', () => {
  describe('part1', () => {
    it('rejects a row that fails the triangle inequality', () => {
      // Arrange
      const dayInstance = new year2016day3();
      dayInstance.input = ['5 10 25'];

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Possible triangles by row: 0');
    });

    it('accepts a row that satisfies the triangle inequality', () => {
      // Arrange
      const dayInstance = new year2016day3();
      dayInstance.input = ['5 10 25', '10 12 15'];

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Possible triangles by row: 1');
    });
  });

  describe('part2', () => {
    it('reads triangles by column in groups of three rows', () => {
      // Arrange
      const dayInstance = new year2016day3();
      dayInstance.input = ['101 301 501', '102 302 502', '103 303 503', '201 401 601', '202 402 602', '203 403 603'];

      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Possible triangles by column: 6');
    });
  });
});
