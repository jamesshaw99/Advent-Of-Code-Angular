import { year2022day17 } from '../day17';

describe('2022 day17', () => {
  let dayInstance: year2022day17;

  beforeEach(() => {
    // Arrange
    dayInstance = new year2022day17();
    dayInstance.input = ['>>><<><>><<<>><>>><<<>>><<<><<<>><>><<>>'];
  });

  describe('part1', () => {
    it('finds the tower height after 2022 rocks have fallen', () => {
      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Tower height: 3068');
    });
  });

  describe('part2', () => {
    it('finds the tower height after one trillion rocks have fallen', () => {
      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Tower height: 1514285714288');
    });
  });
});
