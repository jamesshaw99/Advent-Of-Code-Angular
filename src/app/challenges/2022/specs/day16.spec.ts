import { year2022day16 } from '../day16';

describe('2022 day16', () => {
  const officialInput = [
    'Valve AA has flow rate=0; tunnels lead to valves DD, II, BB',
    'Valve BB has flow rate=13; tunnels lead to valves CC, AA',
    'Valve CC has flow rate=2; tunnels lead to valves DD, BB',
    'Valve DD has flow rate=20; tunnels lead to valves CC, AA, EE',
    'Valve EE has flow rate=3; tunnels lead to valves FF, DD',
    'Valve FF has flow rate=0; tunnels lead to valves EE, GG',
    'Valve GG has flow rate=0; tunnels lead to valves FF, HH',
    'Valve HH has flow rate=22; tunnels lead to valve GG',
    'Valve II has flow rate=0; tunnels lead to valves AA, JJ',
    'Valve JJ has flow rate=21; tunnels lead to valve II',
  ];

  let dayInstance: year2022day16;

  beforeEach(() => {
    // Arrange
    dayInstance = new year2022day16();
    dayInstance.input = officialInput;
  });

  describe('part1', () => {
    it('finds the most pressure that can be released alone in 30 minutes', () => {
      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Most pressure released: 1651');
    });
  });

  describe('part2', () => {
    it("finds the most pressure that can be released with an elephant's help in 26 minutes", () => {
      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe("Most pressure released with an elephant's help: 1707");
    });
  });
});
