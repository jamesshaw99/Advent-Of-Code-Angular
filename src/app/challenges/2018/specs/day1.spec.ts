import { year2018day1 } from '../day1';

describe('2018 day1', () => {
  let instance: year2018day1;

  beforeEach(() => {
    instance = new year2018day1();
  });

  describe('part1', () => {
    it.each([
      { description: 'sums frequency changes', input: ['+1', '-2', '+3', '+1'], expected: 'Resulting frequency: 3' },
      { description: 'handles a run of positive changes', input: ['+1', '+1', '+1'], expected: 'Resulting frequency: 3' },
      { description: 'handles changes that net to zero', input: ['+1', '+1', '-2'], expected: 'Resulting frequency: 0' },
      { description: 'handles a run of negative changes', input: ['-1', '-2', '-3'], expected: 'Resulting frequency: -6' },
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
        description: 'finds the first frequency reached twice, repeating the list as needed',
        input: ['+1', '-2', '+3', '+1'],
        expected: 'First frequency reached twice: 2',
      },
      {
        description: 'finds a repeat within a single pass',
        input: ['+1', '-1'],
        expected: 'First frequency reached twice: 0',
      },
      {
        description: 'finds a repeat requiring multiple passes (example 2)',
        input: ['+3', '+3', '+4', '-2', '-4'],
        expected: 'First frequency reached twice: 10',
      },
      {
        description: 'finds a repeat requiring multiple passes (example 3)',
        input: ['-6', '+3', '+8', '+5', '-6'],
        expected: 'First frequency reached twice: 5',
      },
      {
        description: 'finds a repeat requiring multiple passes (example 4)',
        input: ['+7', '+7', '-2', '-7', '-4'],
        expected: 'First frequency reached twice: 14',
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
