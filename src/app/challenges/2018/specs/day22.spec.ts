import { year2018day22 } from '../day22';

describe('2018 day22', () => {
  let instance: year2018day22;

  beforeEach(() => {
    instance = new year2018day22();
  });

  describe('part1', () => {
    it.each([[['depth: 510', 'target: 10,10'], 'Total risk level: 114']])(
      'finds the total risk level for %s',
      (input, expected) => {
        // Arrange
        instance.input = input;
        instance.preChallenge();

        // Act
        const result = instance.part1();

        // Assert
        expect(result).toBe(expected);
      }
    );
  });

  describe('part2', () => {
    it.each([[['depth: 510', 'target: 10,10'], 'Fastest route: 45 minutes']])(
      'finds the fastest route in minutes for %s',
      (input, expected) => {
        // Arrange
        instance.input = input;
        instance.preChallenge();

        // Act
        const result = instance.part2();

        // Assert
        expect(result).toBe(expected);
      }
    );
  });
});
