import { year2022day23 } from '../day23';

describe('2022 day23', () => {
  const officialInput = [
    '....#..',
    '..###.#',
    '#...#.#',
    '.#...##',
    '#.###..',
    '##.#.##',
    '.#..#..',
  ];

  let dayInstance: year2022day23;

  beforeEach(() => {
    // Arrange
    dayInstance = new year2022day23();
    dayInstance.input = officialInput;
  });

  describe('part1', () => {
    it('counts empty ground tiles in the bounding rectangle after 10 rounds', () => {
      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Empty ground tiles: 110');
    });
  });

  describe('part2', () => {
    it('finds the first round in which no elf moves', () => {
      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('First round with no movement: 20');
    });
  });
});
