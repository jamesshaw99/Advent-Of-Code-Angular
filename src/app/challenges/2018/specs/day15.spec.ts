import { year2018day15 } from '../day15';

describe('2018 day15', () => {
  let instance: year2018day15;

  beforeEach(() => {
    instance = new year2018day15();
  });

  describe('part1', () => {
    it.each([
      [
        ['#######', '#.G...#', '#...EG#', '#.#.#G#', '#..G#E#', '#.....#', '#######'],
        'Outcome: 27730',
      ],
      [
        ['#######', '#G..#E#', '#E#E.E#', '#G.##.#', '#...#E#', '#...E.#', '#######'],
        'Outcome: 36334',
      ],
      [
        ['#######', '#E..EG#', '#.#G.E#', '#E.##E#', '#G..#.#', '#..E#.#', '#######'],
        'Outcome: 39514',
      ],
      [
        ['#######', '#.E...#', '#.#..G#', '#.###.#', '#E#G#G#', '#...#G#', '#######'],
        'Outcome: 28944',
      ],
    ])('resolves combat to the expected outcome for %j', (input, expected) => {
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
        ['#######', '#.G...#', '#...EG#', '#.#.#G#', '#..G#E#', '#.....#', '#######'],
        'Outcome: 4988',
      ],
      [
        ['#######', '#G..#E#', '#E#E.E#', '#G.##.#', '#...#E#', '#...E.#', '#######'],
        'Outcome: 29064',
      ],
      [
        ['#######', '#E..EG#', '#.#G.E#', '#E.##E#', '#G..#.#', '#..E#.#', '#######'],
        'Outcome: 31284',
      ],
      [
        ['#######', '#.E...#', '#.#..G#', '#.###.#', '#E#G#G#', '#...#G#', '#######'],
        'Outcome: 6474',
      ],
    ])('finds the minimum elf attack power for a lossless victory for %j', (input, expected) => {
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
