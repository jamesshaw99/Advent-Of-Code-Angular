import { year2018day8 } from '../day8';

describe('2018 day8', () => {
  let instance: year2018day8;

  beforeEach(() => {
    instance = new year2018day8();
    // Arrange
    instance.input = ['2 3 0 3 10 11 12 1 1 0 1 99 2 1 1 2'];
    instance.preChallenge();
  });

  describe('part1', () => {
    it('sums all metadata entries in the tree', () => {
      // Act
      const result = instance.part1();

      // Assert
      expect(result).toBe('Sum of all metadata entries: 138');
    });
  });

  describe('part2', () => {
    it('computes the value of the root node', () => {
      // Act
      const result = instance.part2();

      // Assert
      expect(result).toBe('Value of the root node: 66');
    });
  });
});
