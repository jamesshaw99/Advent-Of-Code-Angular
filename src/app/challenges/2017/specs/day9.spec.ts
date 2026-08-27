import { year2017day9 } from '../day9';

describe('2017 day9', () => {
  describe('part1', () => {
    it.each([
      ['{}', 'Total group score: 1'],
      ['{{{}}}', 'Total group score: 6'],
      ['{{},{}}', 'Total group score: 5'],
      ['{{{},{},{{}}}}', 'Total group score: 16'],
      ['{<a>,<a>,<a>,<a>}', 'Total group score: 1'],
      ['{{<ab>},{<ab>},{<ab>},{<ab>}}', 'Total group score: 9'],
      ['{{<!!>},{<!!>},{<!!>},{<!!>}}', 'Total group score: 9'],
      ['{{<a!>},{<a!>},{<a!>},{<ab>}}', 'Total group score: 3'],
    ])('sums group scores for stream %s', (stream, expected) => {
      // Arrange
      const dayInstance = new year2017day9();
      dayInstance.input = [stream];

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe(expected);
    });
  });

  describe('part2', () => {
    it.each([
      ['<>', 'Total non-canceled garbage character count: 0'],
      ['<random characters>', 'Total non-canceled garbage character count: 17'],
      ['<<<<>', 'Total non-canceled garbage character count: 3'],
      ['<{!>}>', 'Total non-canceled garbage character count: 2'],
      ['<!!>', 'Total non-canceled garbage character count: 0'],
      ['<!!!>>', 'Total non-canceled garbage character count: 0'],
      ['<{o"i!a,<{i<a>', 'Total non-canceled garbage character count: 10'],
    ])('counts non-canceled garbage characters for stream %s', (stream, expected) => {
      // Arrange
      const dayInstance = new year2017day9();
      dayInstance.input = [stream];

      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe(expected);
    });
  });
});
