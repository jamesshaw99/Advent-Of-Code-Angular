import { year2019day4 } from '../day4';

describe('2019 day4', () => {
  let instance: year2019day4;

  beforeEach(() => {
    instance = new year2019day4();
  });

  describe('part1', () => {
    it.each([
      {
        description: 'counts 111111 as valid (double, never decreases)',
        input: ['111111-111111'],
        expected: '1 different passwords meet the criteria',
      },
      {
        description: 'rejects 223450 (contains a decreasing pair)',
        input: ['223450-223450'],
        expected: '0 different passwords meet the criteria',
      },
      {
        description: 'rejects 123789 (no repeated digit)',
        input: ['123789-123789'],
        expected: '0 different passwords meet the criteria',
      },
    ])('$description', ({ input, expected }) => {
      // Arrange
      instance.input = input;
      instance.preChallenge();

      // Act
      const result = instance.part1();

      // Assert
      expect(result).toBe(expected);
    });
  });

  describe('part2', () => {
    it.each([
      {
        description: 'counts 112233 as valid under the stricter adjacency rule',
        input: ['112233-112233'],
        expected: '1 different passwords meet the criteria',
      },
      {
        description: 'rejects 123444 (triple digit is not an isolated double)',
        input: ['123444-123444'],
        expected: '0 different passwords meet the criteria',
      },
      {
        description: 'counts 111122 as valid (still contains an isolated double 22)',
        input: ['111122-111122'],
        expected: '1 different passwords meet the criteria',
      },
    ])('$description', ({ input, expected }) => {
      // Arrange
      instance.input = input;
      instance.preChallenge();

      // Act
      const result = instance.part2();

      // Assert
      expect(result).toBe(expected);
    });
  });
});
