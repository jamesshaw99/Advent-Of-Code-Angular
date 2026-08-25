import { year2019day16 } from '../day16';

describe('2019 day16', () => {
  let instance: year2019day16;

  beforeEach(() => {
    instance = new year2019day16();
  });

  describe('part1', () => {
    it.each([
      {
        description: 'finds the first 8 digits after 100 phases (80871224585914546619083218645595)',
        input: ['80871224585914546619083218645595'],
        expected: 'First 8 digits: 24176176',
      },
      {
        description: 'finds the first 8 digits after 100 phases (19617804207202209144916044189917)',
        input: ['19617804207202209144916044189917'],
        expected: 'First 8 digits: 73745418',
      },
      {
        description: 'finds the first 8 digits after 100 phases (69317163492948606335995924319873)',
        input: ['69317163492948606335995924319873'],
        expected: 'First 8 digits: 52432133',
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
        description: 'finds the 8 message digits at the offset (03036732577212944063491565474664)',
        input: ['03036732577212944063491565474664'],
        expected: 'First 8 digits: 84462026',
      },
      {
        description: 'finds the 8 message digits at the offset (02935109699940807407585447034323)',
        input: ['02935109699940807407585447034323'],
        expected: 'First 8 digits: 78725270',
      },
      {
        description: 'finds the 8 message digits at the offset (03081770884921959731165446850517)',
        input: ['03081770884921959731165446850517'],
        expected: 'First 8 digits: 53553731',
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
