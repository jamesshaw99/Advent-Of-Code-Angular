import { year2025day12 } from '../day12';

describe('2025 day 12', () => {
  let instance: year2025day12;
  const input: string[] = [
    '0:',
    '###',
    '##.',
    '##.',
    '',
    '1:',
    '###',
    '##.',
    '.##',
    '',
    '2:',
    '.##',
    '###',
    '##.',
    '',
    '3:',
    '##.',
    '###',
    '##.',
    '',
    '4:',
    '###',
    '#..',
    '###',
    '',
    '5:',
    '###',
    '.#.',
    '###',
    '',
    '4x4: 0 0 0 0 2 0',
    '12x5: 1 0 1 0 2 2',
    '12x5: 1 0 1 0 3 2',
  ];

  beforeEach(() => {
    instance = new year2025day12();
  });

  describe('PreChallenge', () => {
    it('should parse shape definitions and regions', () => {
      // Act
      instance.input = input;
      instance.preChallenge();

      // Assert
      expect(instance.shapeCells.size).toBe(6);
      expect(instance.shapeCells.get(0)).toEqual([
        [0, 0], [0, 1], [0, 2],
        [1, 0], [1, 1],
        [2, 0], [2, 1],
      ]);
      expect(instance.regions).toEqual([
        { width: 4, length: 4, counts: [0, 0, 0, 0, 2, 0] },
        { width: 12, length: 5, counts: [1, 0, 1, 0, 2, 2] },
        { width: 12, length: 5, counts: [1, 0, 1, 0, 3, 2] },
      ]);
    });
  });

  describe('Challenges', () => {
    it('Part 1 should count how many regions can fit all their presents', () => {
      // Arrange
      instance.input = input;
      instance.preChallenge();

      // Act
      const result = instance.part1();

      // Assert
      expect(result).toBe('The number of regions that can fit all their presents is: 2');
    });
  });
});
