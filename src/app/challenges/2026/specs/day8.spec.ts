import { year2026day8 } from '../day8';

describe('2026 day 8', () => {
  let instance: year2026day8;
  const input: string[] = ['Seed: abcde', 'Password start: 60', 'Password length: 8'];

  function load(lines: string[]) {
    instance.input = lines;
    instance.preChallenge();
  }

  beforeEach(() => {
    instance = new year2026day8();
    load(input);
  });

  describe('preChallenge', () => {
    it('should read the seed, start and length', () => {
      // Act
      const result = [instance.seed, instance.start, instance.length];

      // Assert
      expect(result).toEqual(['abcde', 60n, 8]);
    });

    it('should reject a line it does not recognise', () => {
      // Act
      const parse = () => load(['Seed: abcde', 'Password colour: blue']);

      // Assert
      expect(parse).toThrow('Unrecognised instruction: Password colour: blue');
    });
  });

  describe('extend', () => {
    it.each([
      { steps: 1, expected: 'abcdea' },
      { steps: 2, expected: 'abcdeacb' },
      { steps: 11, expected: 'abcdeacbedccaedebcaecdebcaaccdebcdeaccdebbedeaccdeacbedeaccdceacbedeacc' },
    ])('should match the puzzle after step $steps', ({ steps, expected }) => {
      // Act
      const result = instance.extend(steps);

      // Assert
      expect(result).toBe(expected);
    });
  });

  describe('letterAt', () => {
    it('should agree with the simulated string at every position', () => {
      // Arrange
      const simulated = instance.extend(40);

      // Act
      const result = [...simulated].map((_, index) => instance.letterAt(BigInt(index)));

      // Assert
      expect(result.join('')).toBe(simulated);
    });

    it('should agree with the simulated string for a two-letter seed', () => {
      // Arrange
      load(['Seed: xy', 'Password start: 1', 'Password length: 1']);
      const simulated = instance.extend(30);

      // Act
      const result = [...simulated].map((_, index) => instance.letterAt(BigInt(index)));

      // Assert
      expect(result.join('')).toBe(simulated);
    });

    it('should resolve a position far beyond what could be built', () => {
      // Arrange
      load(['Seed: abcde', 'Password start: 1000000000000000000', 'Password length: 8']);

      // Act
      const result = instance.password();

      // Assert
      expect(result).toMatch(/^[a-e]{8}$/);
    });

    it('should throw for a seed too short to extend', () => {
      // Arrange
      load(['Seed: a', 'Password start: 1', 'Password length: 1']);

      // Act
      const letter = () => instance.letterAt(0n);

      // Assert
      expect(letter).toThrow('The seed must be at least 2 letters long');
    });
  });

  describe('challenges', () => {
    it('should read the password in part 1', () => {
      // Act
      const result = instance.part1();

      // Assert
      expect(result).toBe('The password is dceacbed');
    });

    it('should read the password past the protocol offset in part 2', () => {
      // Act
      const result = instance.part2();

      // Assert
      expect(result).toBe('The new password is edebcaac');
    });
  });
});
