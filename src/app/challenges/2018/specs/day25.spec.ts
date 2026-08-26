import { year2018day25 } from '../day25';

describe('2018 day25', () => {
  let instance: year2018day25;

  beforeEach(() => {
    instance = new year2018day25();
  });

  describe('part1', () => {
    it.each([
      [
        ['0,0,0,0', '3,0,0,0', '0,3,0,0', '0,0,3,0', '0,0,0,3', '0,0,0,6', '9,0,0,0', '12,0,0,0'],
        'Constellations: 2',
      ],
      [
        [
          '-1,2,2,0',
          '0,0,2,-2',
          '0,0,0,-2',
          '-1,2,0,0',
          '-2,-2,-2,2',
          '3,0,2,-1',
          '-1,3,2,2',
          '-1,0,-1,0',
          '0,2,1,-2',
          '3,0,0,0',
        ],
        'Constellations: 4',
      ],
      [
        [
          '1,-1,0,1',
          '2,0,-1,0',
          '3,2,-1,0',
          '0,0,3,1',
          '0,0,-1,-1',
          '2,3,-2,0',
          '-2,2,0,0',
          '2,-2,0,-1',
          '1,-1,0,-1',
          '3,2,0,2',
        ],
        'Constellations: 3',
      ],
      [
        [
          '1,-1,-1,-2',
          '-2,-2,0,1',
          '0,2,1,3',
          '-2,3,-2,1',
          '0,2,3,-2',
          '-1,-1,1,-2',
          '0,-2,-1,0',
          '-2,2,3,-1',
          '1,2,2,0',
          '-1,-2,0,-2',
        ],
        'Constellations: 8',
      ],
    ])('counts the number of constellations formed by the points', (input, expected) => {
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
    it('returns a fixed celebratory message with no computation required', () => {
      // Arrange
      instance.input = [];
      instance.preChallenge();

      // Act
      const result = instance.part2();

      // Assert
      expect(result).toBe('Merry Christmas!');
    });
  });
});
