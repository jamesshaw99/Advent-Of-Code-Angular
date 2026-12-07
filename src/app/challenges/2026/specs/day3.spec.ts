import { year2026day3 } from '../day3';

describe('2026 day 3', () => {
  let instance: year2026day3;

  function load(map: string[]) {
    instance.input = map;
    instance.preChallenge();
  }

  beforeEach(() => {
    instance = new year2026day3();
  });

  describe('preChallenge', () => {
    it('should record the grid size and tree positions', () => {
      // Arrange
      const map = ['#..', '.#.', ''];

      // Act
      load(map);

      // Assert
      expect(instance.rows).toBe(2);
      expect(instance.cols).toBe(3);
      expect(instance.isTree(0, 0)).toBe(true);
      expect(instance.isTree(1, 1)).toBe(true);
      expect(instance.isTree(0, 1)).toBe(false);
    });
  });

  describe('challenges', () => {
    it('should count every square in part 1', () => {
      // Arrange
      load(['#.#.#', '.....', '#.#.#', '.....', '#.#.#']);

      // Act
      const result = instance.part1();

      // Assert
      expect(result).toBe('The map contains 5 squares');
    });

    it('should count squares at any rotation in part 2', () => {
      // Arrange
      load(['#..#..#', '.......', '.......', '#..#..#', '.......', '.......', '#..#..#']);

      // Act
      const result = instance.part2();

      // Assert
      expect(result).toBe('The map contains 6 squares at any rotation');
    });
  });

  describe('countRotatedSquares', () => {
    it.each([
      { description: 'an axis-aligned square', map: ['#...#', '.....', '.....', '.....', '#...#'], expected: 1 },
      { description: 'a gently tilted square', map: ['.#...', '....#', '.....', '#....', '...#.'], expected: 1 },
      { description: 'a diamond', map: ['..#..', '.....', '#...#', '.....', '..#..'], expected: 1 },
      { description: 'a square on a wide map', map: ['....#..', '.......', '#......', '.......', '......#', '.......', '..#....'], expected: 1 },
      { description: 'a 3x3 lattice of trees', map: ['#..#..#', '.......', '.......', '#..#..#', '.......', '.......', '#..#..#'], expected: 6 },
      { description: 'a tilted 3x3 lattice', map: ['..#....', '....#..', '.#....#', '...#...', '#....#.', '..#....', '....#..'], expected: 6 },
      { description: 'clutter with rotated squares', map: ['#.###', '.##.#', '##.##', '.#.#.', '.##.#'], expected: 5 },
      { description: 'a full 7x7 grid', map: ['#######', '#######', '#######', '#######', '#######', '#######', '#######'], expected: 196 },
    ])('should find $expected for $description', ({ map, expected }) => {
      // Arrange
      load(map);

      // Act
      const result = instance.countRotatedSquares();

      // Assert
      expect(result).toBe(expected);
    });
  });

  describe('countSquares', () => {
    it.each([
      { description: 'a large square in the corners', map: ['#...#', '.....', '.....', '.....', '#...#'], expected: 1 },
      { description: 'an offset square', map: ['.#..#', '.....', '.....', '.#..#', '.....'], expected: 1 },
      { description: 'a 1x1 square', map: ['.....', '.....', '.##..', '.##..', '.....'], expected: 1 },
      { description: 'one square among clutter', map: ['#.###', '.##.#', '##.##', '.#.#.', '.##.#'], expected: 1 },
      { description: 'two nested squares', map: ['#..#', '.##.', '.##.', '#..#'], expected: 2 },
      { description: 'two overlapping squares', map: ['#...#', '.....', '..#.#', '.....', '#.#.#'], expected: 2 },
      { description: 'two squares on a wide map', map: ['#...#..', '.......', '..#...#', '.......', '#...#..', '.......', '..#...#'], expected: 2 },
      { description: 'two squares among clutter', map: ['.##..', '.##.#', '.....', '#.##.', '..##.'], expected: 2 },
      { description: 'four small and one large square', map: ['#.#.#', '.....', '#.#.#', '.....', '#.#.#'], expected: 5 },
      { description: 'a full 5x5 grid', map: ['#####', '#####', '#####', '#####', '#####'], expected: 30 },
    ])('should find $expected for $description', ({ map, expected }) => {
      // Arrange
      load(map);

      // Act
      const result = instance.countSquares();

      // Assert
      expect(result).toBe(expected);
    });
  });
});
