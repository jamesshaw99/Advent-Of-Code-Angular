import { year2021day22 } from '../day22';

describe('2021 day22', () => {
  const smallExample = [
    'on x=10..12,y=10..12,z=10..12',
    'on x=11..13,y=11..13,z=11..13',
    'off x=9..11,y=9..11,z=9..11',
    'on x=10..10,y=10..10,z=10..10',
  ];

  const largerExample = [
    'on x=-20..26,y=-36..17,z=-47..7',
    'on x=-20..33,y=-21..23,z=-26..28',
    'on x=-22..28,y=-29..23,z=-38..16',
    'on x=-46..7,y=-6..46,z=-50..-1',
    'on x=-49..1,y=-3..46,z=-24..28',
    'on x=2..47,y=-22..22,z=-23..27',
    'on x=-27..23,y=-28..26,z=-21..29',
    'on x=-39..5,y=-6..47,z=-3..44',
    'on x=-30..21,y=-8..43,z=-13..34',
    'on x=-22..26,y=-27..20,z=-29..19',
    'off x=-48..-32,y=26..41,z=-47..-37',
    'on x=-12..35,y=6..50,z=-50..-2',
    'off x=-48..-32,y=-32..-16,z=-15..-5',
    'on x=-18..26,y=-33..15,z=-7..46',
    'off x=-40..-22,y=-38..-28,z=23..41',
    'on x=-16..35,y=-41..10,z=-47..6',
    'off x=-32..-23,y=11..30,z=-14..3',
    'on x=-49..-5,y=-3..45,z=-29..18',
    'off x=18..30,y=-20..-8,z=-3..13',
    'on x=-41..9,y=-7..43,z=-33..15',
    'on x=-54112..-39298,y=-85059..-49293,z=-27449..7877',
    'on x=967..23432,y=45373..81175,z=27513..53682',
  ];

  let dayInstance: year2021day22;

  describe('part1', () => {
    beforeEach(() => {
      // Arrange
      dayInstance = new year2021day22();
      dayInstance.input = largerExample;
      dayInstance.preChallenge();
    });

    it('counts cubes on within the -50..50 initialization region after the larger example', () => {
      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Cubes on: 590784');
    });

    it('counts cubes on for the tiny four-instruction example', () => {
      // Arrange
      dayInstance.input = smallExample;
      dayInstance.preChallenge();

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Cubes on: 39');
    });
  });

  describe('part2', () => {
    it('matches part1 when every instruction already lies within -50..50, since filtering is then a no-op', () => {
      // Arrange
      dayInstance = new year2021day22();
      dayInstance.input = smallExample;
      dayInstance.preChallenge();

      // Act
      const part1Result = dayInstance.part1();
      const part2Result = dayInstance.part2();

      // Assert
      expect(part2Result).toBe(part1Result);
      expect(part2Result).toBe('Cubes on: 39');
    });
  });
});
