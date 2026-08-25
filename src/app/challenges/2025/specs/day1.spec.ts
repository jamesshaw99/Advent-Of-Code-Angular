import { year2025day1 } from '../day1';

describe('2025 day 1', () => {
  let instance: year2025day1;
  const input: string[] = [
    'L68',
    'L30',
    'R48',
    'L5',
    'R60',
    'L55',
    'L1',
    'L99',
    'R14',
    'L82',
  ];

  beforeEach(() => {
    instance = new year2025day1();
    instance.input = input;
  });

  describe('challenges', () => {
    it('should calculate password correctly in part 1', () => {
      // Act
      const result = instance.part1();

      // Assert
      expect(result).toBe('Password to open the door is 3');
    });

    it('should calculate password correctly in part 2', () => {
      // Act
      const result = instance.part2();

      // Assert
      expect(result).toBe('Password to open the door is 6');
    });
  });

  describe('parseInstruction', () => {
    [
      { input: 'L10', direction: 'L', value: 10 },
      { input: 'R542', direction: 'R', value: 542 },
    ].forEach(({ input, direction, value }) => {
      it(`should return direction and value for input ${input}`, () => {
        // Act
        const result = instance.parseInstruction(input);

        // Assert
        expect(result.direction).toBe(direction);
        expect(result.value).toBe(value);
      });
    });
  });

  describe('applyMove', () => {
    it(`should add value to position when direction is 'R'`, () => {
      // Act
      const result = instance.applyMove(50, 'R', 20);

      // Assert
      expect(result).toBe(70);
    });

    it(`should subtract value to position when direction is 'L'`, () => {
      // Act
      const result = instance.applyMove(50, 'L', 20);

      // Assert
      expect(result).toBe(30);
    });
  });

  describe('normalisePosition', () => {
    it('should loop large values back into the accepted range', () => {
      // Act
      const result = instance.normalizePosition(1085);

      // Assert
      expect(result).toBe(85);
    });

    it('should loop negative values back into the accepted range', () => {
      // Act
      const result = instance.normalizePosition(-1085);

      // Assert
      expect(result).toBe(15);
    });
  });

  describe('countWrapsAndNormalize', () => {
    it.each([
      { description: 'should not count a wrap when moving within range', newPosition: 50, oldPosition: 30, expectedWrapCount: 0, expectedNormalizedPosition: 50 },
      { description: 'should count one wrap when going from 95 to 155 (wrapping forward once)', newPosition: 155, oldPosition: 95, expectedWrapCount: 1, expectedNormalizedPosition: 55 },
      { description: 'should count one wrap when going from 50 to -18 (wrapping backward once)', newPosition: -18, oldPosition: 50, expectedWrapCount: 1, expectedNormalizedPosition: 82 },
      { description: 'should not count a wrap when starting at 0 and going negative', newPosition: -5, oldPosition: 0, expectedWrapCount: 0, expectedNormalizedPosition: 95 },
      { description: 'should not count a wrap when landing exactly on 100 (position normalizes to 0)', newPosition: 100, oldPosition: 52, expectedWrapCount: 0, expectedNormalizedPosition: 0 },
      { description: 'should count one wrap when landing exactly on 200 (position normalizes to 0)', newPosition: 200, oldPosition: 50, expectedWrapCount: 1, expectedNormalizedPosition: 0 },
      { description: 'should count multiple wraps when going far forward', newPosition: 350, oldPosition: 10, expectedWrapCount: 3, expectedNormalizedPosition: 50 },
      { description: 'should count multiple wraps when going far backward', newPosition: -250, oldPosition: 20, expectedWrapCount: 3, expectedNormalizedPosition: 50 },
      { description: 'should handle landing on exact negative multiple of 100', newPosition: -100, oldPosition: 50, expectedWrapCount: 1, expectedNormalizedPosition: 0 },
      { description: 'should handle landing on exact negative multiple of 100 with multiple wraps', newPosition: -200, oldPosition: 50, expectedWrapCount: 2, expectedNormalizedPosition: 0 },
      { description: 'should not count a wrap when position stays at 0', newPosition: 0, oldPosition: 0, expectedWrapCount: 0, expectedNormalizedPosition: 0 },
      { description: 'should handle moving from 0 to positive values within range', newPosition: 14, oldPosition: 0, expectedWrapCount: 0, expectedNormalizedPosition: 14 },
      { description: 'should handle the example case: position 99 to 0 (L99)', newPosition: 0, oldPosition: 99, expectedWrapCount: 0, expectedNormalizedPosition: 0 },
      { description: 'should handle the example case: position 0 to 99 (L1)', newPosition: -1, oldPosition: 0, expectedWrapCount: 0, expectedNormalizedPosition: 99 },
    ])('$description', ({ newPosition, oldPosition, expectedWrapCount, expectedNormalizedPosition }) => {
      // Act
      const result = instance.countWrapsAndNormalize(newPosition, oldPosition);

      // Assert
      expect(result.wrapCount).toBe(expectedWrapCount);
      expect(result.normalizedPosition).toBe(expectedNormalizedPosition);
    });
  });
});
