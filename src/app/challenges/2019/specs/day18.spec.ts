import { year2019day18 } from '../day18';

describe('2019 day18', () => {
  let instance: year2019day18;

  beforeEach(() => {
    instance = new year2019day18();
  });

  describe('part1', () => {
    it.each([
      {
        maze: [
          '#########',
          '#b.A.@.a#',
          '#########'
        ],
        expectedSteps: 8
      },
      {
        maze: [
          '########################',
          '#f.D.E.e.C.b.A.@.a.B.c.#',
          '######################.#',
          '#d.....................#',
          '########################'
        ],
        expectedSteps: 86
      },
      {
        maze: [
          '########################',
          '#...............b.C.D.f#',
          '#.######################',
          '#.....@.a.B.c.d.A.e.F.g#',
          '########################'
        ],
        expectedSteps: 132
      },
      {
        maze: [
          '#################',
          '#i.G..c...e..H.p#',
          '########.########',
          '#j.A..b...f..D.o#',
          '########@########',
          '#k.E..a...g..B.n#',
          '########.########',
          '#l.F..d...h..C.m#',
          '#################'
        ],
        expectedSteps: 136
      },
      {
        maze: [
          '########################',
          '#@..............ac.GI.b#',
          '###d#e#f################',
          '###A#B#C################',
          '###g#h#i################',
          '########################'
        ],
        expectedSteps: 81
      }
    ])('collects all keys in $expectedSteps steps', ({ maze, expectedSteps }) => {
      // Arrange
      instance.input = maze;
      instance.preChallenge();

      // Act
      const result = instance.part1();

      // Assert
      expect(result).toBe(`${expectedSteps}`);
    });
  });

  describe('part2', () => {
    it('collects all keys across four split-entrance robots in 8 steps', () => {
      // Arrange
      instance.input = [
        '#######',
        '#a.#Cd#',
        '##...##',
        '##.@.##',
        '##...##',
        '#cB#Ab#',
        '#######'
      ];
      instance.preChallenge();

      // Act
      const result = instance.part2();

      // Assert
      expect(result).toBe('8');
    });
  });
});
