import { year2019day10 } from '../day10';

describe('2019 day10', () => {
  let instance: year2019day10;

  beforeEach(() => {
    // Arrange
    instance = new year2019day10();
    instance.input = [
      '.#..##.###...#######',
      '##.############..##.',
      '.#.######.########.#',
      '.###.#######.####.#.',
      '#####.##.#.##.###.##',
      '..#####..#.#########',
      '####################',
      '#.####....###.#.#.##',
      '##.#################',
      '#####.##.###..####..',
      '..######..##.#######',
      '####.##.####...##..#',
      '.#####..#.######.###',
      '##...#.##########...',
      '#.##########.#######',
      '.####.#.###.###.#.##',
      '....##.##.###..#####',
      '.#.#.###########.###',
      '#.#.#.#####.####.###',
      '###.##.####.##.#..##',
    ];
    instance.preChallenge();
  });

  describe('part1', () => {
    it('finds the best asteroid station with the most other asteroids in direct line of sight', () => {
      // Act
      const result = instance.part1();

      // Assert
      expect(result).toBe('Asteroids visible from best station: 210');
    });
  });

  describe('part2', () => {
    it('finds the 200th asteroid vaporized by the rotating laser', () => {
      // Act
      const result = instance.part2();

      // Assert
      expect(result).toBe('200th asteroid vaporized: 802');
    });
  });
});
