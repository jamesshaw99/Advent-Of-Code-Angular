import { year2026day2 } from '../day2';

describe('2026 day 2', () => {
  let instance: year2026day2;

  beforeEach(() => {
    instance = new year2026day2();
    instance.input = ['obbvb'];
    instance.preChallenge();
  });

  describe('preChallenge', () => {
    it('should join the program across lines and drop whitespace', () => {
      // Arrange
      instance.input = ['roy ', 'gbv', ''];

      // Act
      instance.preChallenge();

      // Assert
      expect(instance.program).toBe('roygbv');
    });
  });

  describe('challenges', () => {
    it('should calculate the total distance in part 1', () => {
      // Act
      const result = instance.part1();

      // Assert
      expect(result).toBe('The robot travels a total distance of 16');
    });

    it('should calculate the rearranged total distance in part 2', () => {
      // Arrange
      instance.input = ['rybryb'];
      instance.preChallenge();

      // Act
      const result = instance.part2();

      // Assert
      expect(result).toBe('The rearranged program travels a total distance of 32');
    });
  });

  describe('rearrange', () => {
    it.each([
      { program: 'rybryb', expected: 'rrbbyy' },
      { program: 'vrvbvg', expected: 'rvvvbg' },
    ])('should rearrange $program into $expected', ({ program, expected }) => {
      // Act
      const result = instance.rearrange(program);

      // Assert
      expect(result).toBe(expected);
    });

    it.each([
      { program: 'rybryb', expected: 32 },
      { program: 'vrvbvg', expected: 33 },
      { program: 'groovyyoyo', expected: 55 },
      { program: 'roygbvroygbvroygbv', expected: 103 },
    ])('should give a total distance of $expected for $program once rearranged', ({ program, expected }) => {
      // Act
      const result = instance.totalDistance(instance.rearrange(program));

      // Assert
      expect(result).toBe(expected);
    });
  });

  describe('totalDistance', () => {
    it.each([
      { program: 'obbvb', expected: 16 },
      { program: 'roygbv', expected: 11 },
      { program: 'vbgyor', expected: 30 },
      { program: 'vvvvvv', expected: 35 },
    ])('should travel $expected for program $program', ({ program, expected }) => {
      // Act
      const result = instance.totalDistance(program);

      // Assert
      expect(result).toBe(expected);
    });
  });

  describe('distanceTo', () => {
    it.each([
      { description: 'one step forward', from: 0, to: 1, expected: 1 },
      { description: 'a full loop when the colour is the same', from: 0, to: 0, expected: 6 },
      { description: 'wrapping past violet back to red', from: 5, to: 0, expected: 1 },
      { description: 'wrapping from blue round to green', from: 4, to: 3, expected: 5 },
    ])('should be $expected for $description', ({ from, to, expected }) => {
      // Act
      const result = instance.distanceTo(from, to);

      // Assert
      expect(result).toBe(expected);
    });
  });
});
