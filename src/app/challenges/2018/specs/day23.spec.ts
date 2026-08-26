import { year2018day23 } from '../day23';

describe('2018 day23', () => {
  let instance: year2018day23;

  beforeEach(() => {
    instance = new year2018day23();
  });

  describe('part1', () => {
    it.each([
      [
        [
          'pos=<0,0,0>, r=4',
          'pos=<1,0,0>, r=1',
          'pos=<4,0,0>, r=3',
          'pos=<0,2,0>, r=1',
          'pos=<0,5,0>, r=3',
          'pos=<0,0,3>, r=1',
          'pos=<1,1,1>, r=1',
          'pos=<1,1,2>, r=1',
          'pos=<1,3,1>, r=1',
        ],
        'Bots in range: 7',
      ],
    ])('counts how many bots are in range of the strongest bot', (input, expected) => {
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
      [
        [
          'pos=<10,12,12>, r=2',
          'pos=<12,14,12>, r=2',
          'pos=<16,12,12>, r=4',
          'pos=<14,14,14>, r=6',
          'pos=<50,50,50>, r=200',
          'pos=<10,10,10>, r=5',
        ],
        'Distance to best point: 36',
      ],
    ])('finds the point in range of the most bots closest to the origin', (input, expected) => {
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
