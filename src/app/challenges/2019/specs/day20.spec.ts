import { year2019day20 } from '../day20';

describe('2019 day20', () => {
  let instance: year2019day20;

  beforeEach(() => {
    instance = new year2019day20();
  });

  const smallMaze = [
    '         A           ',
    '         A           ',
    '  #######.#########  ',
    '  #######.........#  ',
    '  #######.#######.#  ',
    '  #######.#######.#  ',
    '  #######.#######.#  ',
    '  #####  B    ###.#  ',
    'BC...##  C    ###.#  ',
    '  ##.##       ###.#  ',
    '  ##...DE  F  ###.#  ',
    '  #####    G  ###.#  ',
    '  #########.#####.#  ',
    'DE..#######...###.#  ',
    '  #.#########.###.#  ',
    'FG..#########.....#  ',
    '  ###########.#####  ',
    '             Z       ',
    '             Z       '
  ];

  describe('part1', () => {
    it('finds the shortest outer-to-outer path through the example maze (23 steps)', () => {
      // Arrange
      instance.input = smallMaze;
      instance.preChallenge();

      // Act
      const result = instance.part1();

      // Assert
      expect(result).toBe('23');
    });
  });

  describe('part2', () => {
    it('finds the shortest path once portals recurse into nested maze levels (26 steps)', () => {
      // Arrange
      instance.input = smallMaze;
      instance.preChallenge();

      // Act
      const result = instance.part2();

      // Assert
      expect(result).toBe('26');
    });
  });
});
