import { year2022day22 } from '../day22';

describe('2022 day22', () => {
  const officialInput = [
    '        ...#',
    '        .#..',
    '        #...',
    '        ....',
    '...#.......#',
    '........#...',
    '..#....#....',
    '..........#.',
    '        ...#....',
    '        .....#..',
    '        .#..',
    '        ......#.',
    '',
    '10R5L5R10L4R5L5',
  ];

  let dayInstance: year2022day22;

  beforeEach(() => {
    // Arrange
    dayInstance = new year2022day22();
    dayInstance.input = officialInput;
  });

  describe('part1', () => {
    it('finds the final password when the map wraps flat like a torus', () => {
      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Final password: 6032');
    });
  });

  describe('part2', () => {
    it('finds the final password when the map folds into a cube', () => {
      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Final password: 5031');
    });
  });
});
