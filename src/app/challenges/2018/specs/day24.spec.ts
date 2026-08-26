import { year2018day24 } from '../day24';

const SAMPLE_INPUT = [
  'Immune System:',
  '17 units each with 5390 hit points (weak to radiation, bludgeoning) with an attack that does 4507 fire damage at initiative 2',
  '989 units each with 1274 hit points (immune to fire; weak to bludgeoning, slashing) with an attack that does 25 slashing damage at initiative 3',
  '',
  'Infection:',
  '801 units each with 4706 hit points (weak to radiation) with an attack that does 116 bludgeoning damage at initiative 1',
  '4485 units each with 2961 hit points (immune to radiation; weak to fire, cold) with an attack that does 12 slashing damage at initiative 4',
];

describe('2018 day24', () => {
  let instance: year2018day24;

  beforeEach(() => {
    instance = new year2018day24();
  });

  describe('part1', () => {
    it.each([[SAMPLE_INPUT, 'Remaining units: 5216']])(
      'sums the remaining units for whichever side wins an unboosted fight',
      (input, expected) => {
        // Arrange
        instance.input = input;
        instance.preChallenge();

        // Act
        const result = instance.part1();

        // Assert
        expect(result).toBe(expected);
      },
    );
  });

  describe('part2', () => {
    it.each([[SAMPLE_INPUT, 'Remaining units: 51']])(
      'finds the smallest boost that lets the immune system win and sums its remaining units',
      (input, expected) => {
        // Arrange
        instance.input = input;
        instance.preChallenge();

        // Act
        const result = instance.part2();

        // Assert
        expect(result).toBe(expected);
      },
    );
  });
});
