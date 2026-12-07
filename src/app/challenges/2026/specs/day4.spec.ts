import { year2026day4 } from '../day4';

describe('2026 day 4', () => {
  let instance: year2026day4;
  const input: string[] = ['rgbrgbrgbr', '?rv', 'o??v???y', '??bg?v??', '??b?????', '???'];

  beforeEach(() => {
    instance = new year2026day4();
    instance.input = input;
    instance.preChallenge();
  });

  describe('preChallenge', () => {
    it('should keep each non-blank line as a barcode', () => {
      // Arrange
      instance.input = ['rgb ', '', '?r'];

      // Act
      instance.preChallenge();

      // Assert
      expect(instance.barcodes).toEqual(['rgb', '?r']);
    });
  });

  describe('challenges', () => {
    it('should total the instructions needed in part 1', () => {
      // Act
      const result = instance.part1();

      // Assert
      expect(result).toBe('The barcodes need 16 instructions in total');
    });
  });

  describe('minimumInstructions', () => {
    it.each([
      { barcode: 'rgbrgbrgbr', expected: 3 },
      { barcode: '?rv', expected: 2 },
      { barcode: 'o??v???y', expected: 5 },
      { barcode: '??bg?v??', expected: 4 },
      { barcode: '??b?????', expected: 1 },
      { barcode: '???', expected: 1 },
      { barcode: 'rgby', expected: 4 },
    ])('should need $expected instructions for $barcode', ({ barcode, expected }) => {
      // Act
      const result = instance.minimumInstructions(barcode);

      // Assert
      expect(result).toBe(expected);
    });
  });

  describe('fitsPeriod', () => {
    it('should accept a period whose repeats agree on every known colour', () => {
      // Arrange
      const knownIndexes = [0, 3, 7];
      const knownColours = ['o', 'v', 'y'];

      // Act
      const result = instance.fitsPeriod(knownIndexes, knownColours, 5);

      // Assert
      expect(result).toBe(true);
    });

    it('should reject a period where two known colours clash', () => {
      // Arrange
      const knownIndexes = [0, 3, 7];
      const knownColours = ['o', 'v', 'y'];

      // Act
      const result = instance.fitsPeriod(knownIndexes, knownColours, 4);

      // Assert
      expect(result).toBe(false);
    });
  });

  describe('part 2', () => {
    it('should treat every line as one barcode and find the fewest instructions', () => {
      // Arrange
      instance.input = [
        'rro??', '?g', '?g???', '??r?????', '??g?', '??', 'yy?v?o',
        '???v', 'b?g??', '?y??v?or', '????r?o', '??', '?????', '?r??v?r',
      ];
      instance.preChallenge();

      // Act
      const result = instance.part2();

      // Assert
      expect(result).toBe('The single barcode needs 16 instructions');
    });

    it('should let the suggested 16 instructions reproduce the joined barcode', () => {
      // Arrange
      const barcode = 'rro???g?g?????r???????g???yy?v?o???vb?g???y??v?or????r?o????????r??v?r';
      const instructions = 'rrovbrgogryybvro';

      // Act
      const printed = Array.from(barcode, (_, index) => instructions[index % instructions.length]).join('');

      // Assert
      expect([...barcode].every((colour, index) => colour === '?' || colour === printed[index])).toBe(true);
    });
  });
});
