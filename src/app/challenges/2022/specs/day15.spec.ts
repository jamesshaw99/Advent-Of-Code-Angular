import { year2022day15 } from '../day15';

describe('2022 day15', () => {
  const officialInput = [
    'Sensor at x=2, y=18: closest beacon is at x=-2, y=15',
    'Sensor at x=9, y=16: closest beacon is at x=10, y=16',
    'Sensor at x=13, y=2: closest beacon is at x=15, y=3',
    'Sensor at x=12, y=14: closest beacon is at x=10, y=16',
    'Sensor at x=10, y=20: closest beacon is at x=10, y=16',
    'Sensor at x=14, y=17: closest beacon is at x=10, y=16',
    'Sensor at x=8, y=7: closest beacon is at x=2, y=10',
    'Sensor at x=2, y=0: closest beacon is at x=2, y=10',
    'Sensor at x=0, y=11: closest beacon is at x=2, y=10',
    'Sensor at x=20, y=14: closest beacon is at x=25, y=17',
    'Sensor at x=17, y=20: closest beacon is at x=21, y=22',
    'Sensor at x=16, y=7: closest beacon is at x=15, y=3',
    'Sensor at x=14, y=3: closest beacon is at x=15, y=3',
    'Sensor at x=20, y=1: closest beacon is at x=15, y=3',
  ];

  let dayInstance: year2022day15;

  beforeEach(() => {
    // Arrange
    dayInstance = new year2022day15();
    dayInstance.input = officialInput;
  });

  describe('part1', () => {
    it('counts positions on the target row that cannot contain a beacon', () => {
      // Act
      const result = (dayInstance as unknown as { countExcludedOnRow: (row: number) => number })
        .countExcludedOnRow(10);

      // Assert
      expect(result).toBe(26);
    });
  });

  describe('part2', () => {
    it('finds the tuning frequency of the only possible distress beacon position', () => {
      // Act
      const result = (dayInstance as unknown as { findDistressBeacon: (bound: number) => number })
        .findDistressBeacon(20);

      // Assert
      expect(result).toBe(56000011);
    });
  });
});
