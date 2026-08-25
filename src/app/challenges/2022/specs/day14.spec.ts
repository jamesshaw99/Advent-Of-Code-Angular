import { year2022day14 } from '../day14';

describe('2022 day14', () => {
  const officialInput = [
    '498,4 -> 498,6 -> 496,6',
    '503,4 -> 502,4 -> 502,9 -> 494,9',
  ];

  let dayInstance: year2022day14;

  beforeEach(() => {
    // Arrange
    dayInstance = new year2022day14();
    dayInstance.input = officialInput;
  });

  describe('part1', () => {
    it('counts grains of sand at rest before sand falls into the abyss', () => {
      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Grains of sand at rest: 24');
    });
  });

  describe('part2', () => {
    it('counts grains of sand at rest before the source is blocked with a floor', () => {
      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Grains of sand at rest: 93');
    });
  });
});
