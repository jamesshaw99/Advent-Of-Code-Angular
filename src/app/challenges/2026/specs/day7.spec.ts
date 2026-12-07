import { year2026day7 } from '../day7';

describe('2026 day 7', () => {
  let instance: year2026day7;
  const input: string[] = [
    'A is at 10606,13707',
    'B is +17,-161 from A',
    'C is -91,+60 from D',
    'E is at 10379,13888',
    'G is +0,-0 from H',
    'SHOVEL is between F and C',
    'F is at 9960,13817',
    'D is between E and B',
  ];

  function load(lines: string[]) {
    instance.input = lines;
    instance.preChallenge();
  }

  beforeEach(() => {
    instance = new year2026day7();
    load(input);
  });

  describe('parseEquation', () => {
    it('should turn an absolute location into N = c', () => {
      // Act
      const result = instance.parseEquation('A is at 10606,13707');

      // Assert
      expect(Object.fromEntries(result.coefficients)).toEqual({ A: 1n });
      expect(result.constants).toEqual([10606n, 13707n]);
    });

    it('should turn a signed offset into N - F = d', () => {
      // Act
      const result = instance.parseEquation('C is -91,+60 from D');

      // Assert
      expect(Object.fromEntries(result.coefficients)).toEqual({ C: 1n, D: -1n });
      expect(result.constants).toEqual([-91n, 60n]);
    });

    it('should accept a zero offset written with signs', () => {
      // Act
      const result = instance.parseEquation('G is +0,-0 from H');

      // Assert
      expect(result.constants).toEqual([0n, 0n]);
    });

    it('should turn a midpoint into 2N - A - B = 0', () => {
      // Act
      const result = instance.parseEquation('D is between E and B');

      // Assert
      expect(Object.fromEntries(result.coefficients)).toEqual({ D: 2n, E: -1n, B: -1n });
      expect(result.constants).toEqual([0n, 0n]);
    });

    it('should reject an instruction it does not recognise', () => {
      // Act
      const parse = () => instance.parseEquation('X is somewhere');

      // Assert
      expect(parse).toThrow('Unrecognised instruction: X is somewhere');
    });
  });

  describe('challenges', () => {
    it('should find the SHOVEL in part 1', () => {
      // Act
      const result = instance.part1();

      // Assert
      expect(result).toBe('The SHOVEL is at 10185,13797');
    });

    it('should find the X in part 2 by working backwards from a midpoint', () => {
      // Arrange
      load([...input, 'M is between X and D', 'M is at 10500,13720']);

      // Act
      const result = instance.part2();

      // Assert
      expect(result).toBe('The X is at 10499,13723');
    });
  });

  describe('locate', () => {
    it.each([
      { name: 'B', expected: { x: 10623, y: 13546 } },
      { name: 'D', expected: { x: 10501, y: 13717 } },
      { name: 'C', expected: { x: 10410, y: 13777 } },
      { name: 'SHOVEL', expected: { x: 10185, y: 13797 } },
    ])('should place $name at $expected', ({ name, expected }) => {
      // Act
      const result = instance.locate(name);

      // Assert
      expect(result).toEqual(expected);
    });

    it('should use whichever definition can be resolved when a name has several', () => {
      // Arrange
      load(['P is between MISSING and Q', 'Q is at 4,6', 'P is +1,+1 from Q']);

      // Act
      const result = instance.locate('P');

      // Assert
      expect(result).toEqual({ x: 5, y: 7 });
    });

    it('should solve locations that depend on each other in a loop', () => {
      // Arrange
      load(['A is between B and C', 'B is +2,+0 from A', 'C is at 10,0']);

      // Act
      const result = [instance.locate('A'), instance.locate('B')];

      // Assert
      expect(result).toEqual([{ x: 12, y: 0 }, { x: 14, y: 0 }]);
    });

    it('should keep a half-way coordinate exact', () => {
      // Arrange
      load(['A is at 0,0', 'B is at 1,3', 'M is between A and B']);

      // Act
      const result = instance.locate('M');

      // Assert
      expect(result).toEqual({ x: 0.5, y: 1.5 });
    });

    it('should throw when the location is not fixed by the instructions', () => {
      // Act
      const locate = () => instance.locate('G');

      // Assert
      expect(locate).toThrow("G can't be located from the instructions");
    });

    it('should throw when the instructions contradict each other', () => {
      // Arrange
      load(['A is at 1,1', 'A is at 2,2']);

      // Act
      const locate = () => instance.locate('A');

      // Assert
      expect(locate).toThrow('The instructions contradict each other');
    });
  });
});
