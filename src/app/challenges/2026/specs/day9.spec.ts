import { year2026day9 } from '../day9';

describe('2026 day 9', () => {
  let instance: year2026day9;
  const small: string[] = ['...#..', '......', 'F...F.', 'L..7..', '......', '...#..'];
  const large: string[] = [
    '..........',
    '.|.F..|...',
    '..|....-..',
    '...L.F-..J',
    'L...#...-.',
    '.....-...|',
    '..7#L..|..',
    '|.........',
    '..||..-.-.',
    '..........',
  ];

  function load(lines: string[]) {
    instance.input = lines;
    instance.preChallenge();
  }

  beforeEach(() => {
    instance = new year2026day9();
    load(small);
  });

  describe('deduce', () => {
    it('should fill in the small example', () => {
      // Act
      const result = instance.deduce();

      // Assert
      expect(result).toEqual(['F-7#F7', 'L.....', 'F..JF.', 'L..7..', 'F.....', 'L-J#LJ']);
    });

    it('should fill in the large example', () => {
      // Arrange
      load(large);

      // Act
      const result = instance.deduce();

      // Assert
      expect(result).toEqual([
        'F7F-.....7',
        '|||F..|L..',
        '..||FJL-..',
        '...LJF-..J',
        'L..7#L..-7',
        'F..JF-.F7|',
        '|F7#L..|||',
        '|||F...JLJ',
        '||||..---7',
        'LJLJL----J',
      ]);
    });

    it('should throw when a known trace cannot fit its neighbours', () => {
      // Arrange
      load(['-#']);

      // Act
      const deduce = () => instance.deduce();

      // Assert
      expect(deduce).toThrow('The traces on this mainboard contradict each other');
    });

    it('should reject a tile it does not recognise', () => {
      // Arrange
      load(['F?']);

      // Act
      const deduce = () => instance.deduce();

      // Assert
      expect(deduce).toThrow('Unrecognised tile: ?');
    });
  });

  describe('repair', () => {
    it('should close the small example into one loop', () => {
      // Act
      const result = instance.repair();

      // Assert
      expect(result).toEqual(['F-7#F7', 'L7|FJ|', 'FJLJFJ', 'L7F7L7', 'FJ|L7|', 'L-J#LJ']);
    });

    it('should close the large example into one loop', () => {
      // Arrange
      load(large);

      // Act
      const result = instance.repair();

      // Assert
      expect(result).toEqual([
        'F7F-7F7F-7',
        '|||FJ||L7|',
        '||||FJL-J|',
        '|LJLJF---J',
        'L--7#L---7',
        'F--JF-7F7|',
        '|F7#L7||||',
        '|||F7|LJLJ',
        '|||||L---7',
        'LJLJL----J',
      ]);
    });

    it('should not settle for two separate loops', () => {
      // Arrange
      load(['F7F7', 'LJLJ']);

      // Act
      const repair = () => instance.repair();

      // Assert
      expect(repair).toThrow('The traces on this mainboard contradict each other');
    });

    it('should join damaged traces into a loop when no shape is given', () => {
      // Arrange
      load(['....', '....']);

      // Act
      const result = instance.repair();

      // Assert
      expect(result).toEqual(['F--7', 'L--J']);
    });

    it('should throw when a known trace points into an obstruction', () => {
      // Arrange
      load(['-#', '..']);

      // Act
      const repair = () => instance.repair();

      // Assert
      expect(repair).toThrow('The traces on this mainboard contradict each other');
    });
  });

  describe('printTime', () => {
    it('should weight a bottom-right J by its position factor', () => {
      // Arrange
      const board = Array.from({ length: 26 }, (_, r) => (r === 25 ? '##J' : '###'));

      // Act
      const result = instance.printTime(board);

      // Assert
      expect(result).toBe(26338);
    });

    it('should time the tiny complete mainboard', () => {
      // Act
      const result = instance.printTime(['F-7', '|#|', 'L-J']);

      // Assert
      expect(result).toBe(50104);
    });
  });

  describe('challenges', () => {
    it.each([
      { name: 'small', lines: small, expected: 290521 },
      { name: 'large', lines: large, expected: 1853455 },
    ])('should time the $name example in part 1', ({ lines, expected }) => {
      // Arrange
      load(lines);

      // Act
      const result = instance.part1();

      // Assert
      expect(result).toBe(`The partially-repaired mainboard takes ${expected} microseconds to print`);
    });

    it.each([
      { name: 'small', lines: small, expected: 662985 },
      { name: 'large', lines: large, expected: 2663193 },
    ])('should time the fully-repaired $name example in part 2', ({ lines, expected }) => {
      // Arrange
      load(lines);

      // Act
      const result = instance.part2();

      // Assert
      expect(result).toBe(`The fully-repaired mainboard takes ${expected} microseconds to print`);
    });
  });
});
