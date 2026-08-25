import { year2024day4 } from '../day4';

describe('2024 day4', () => {
  let instance: year2024day4;

  beforeEach(() => {
    instance = new year2024day4();
    instance.input = [
        'MMMSXXMASM',
        'MSAMXMSMSA',
        'AMXSXMAAMM',
        'MSAMASMSMX',
        'XMASAMXAMM',
        'XXAMMXXAMA',
        'SMSMSASXSS',
        'SAXAMASAAA',
        'MAMMMXMMMM',
        'MXMXAXMASX'
    ]
  });

  describe('part1', () => {
    it.each([
      {
        description: 'should count occurrences of the word "XMAS" in all directions',
        input: [
          'MMMSXXMASM',
          'MSAMXMSMSA',
          'AMXSXMAAMM',
          'MSAMASMSMX',
          'XMASAMXAMM',
          'XXAMMXXAMA',
          'SMSMSASXSS',
          'SAXAMASAAA',
          'MAMMMXMMMM',
          'MXMXAXMASX'
        ],
        expected: "The word 'XMAS' appears 18 times",
      },
      {
        description: 'should return 0 if the word "XMAS" is not present',
        input: [
          'ABCD',
          'EFGH',
          'IJKL',
          'MNOP'
        ],
        expected: "The word 'XMAS' appears 0 times",
      },
      {
        description: 'should handle input with multiple occurrences in different orientations',
        input: [
          'XMAS',
          'SMAX',
          'SMAX',
          'XMAS',
        ],
        expected: "The word 'XMAS' appears 4 times",
      },
    ])('$description', ({ input, expected }) => {
      // Arrange
      instance.input = input;

      // Act
      const result = instance.part1();

      // Assert
      expect(result).toBe(expected);
    });
  });

  describe('part2', () => {
    it('should count occurrences of "X-MAS" patterns', () => {
      // Act
      const result = instance.part2();

      // Assert
      expect(result).toBe("An X-MAS appears 9 times");
    });

    it('should return 0 if there are no "X-MAS" patterns', () => {
      // Arrange
      instance.input = [
        'ABCD',
        'EFGH',
        'IJKL',
        'MNOP',
      ];

      // Act
      const result = instance.part2();

      // Assert
      expect(result).toBe("An X-MAS appears 0 times");
    });
  });
});
