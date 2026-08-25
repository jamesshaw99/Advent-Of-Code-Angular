import { year2019day7 } from '../day7';

describe('2019 day7', () => {
  let instance: year2019day7;

  beforeEach(() => {
    instance = new year2019day7();
  });

  describe('part1', () => {
    it.each([
      {
        description: 'finds the highest signal for phase sequence 4,3,2,1,0',
        input: ['3,15,3,16,1002,16,10,16,1,16,15,15,4,15,99,0,0'],
        expected: 'Highest signal from thrusters: 43210',
      },
      {
        description: 'finds the highest signal for phase sequence 0,1,2,3,4',
        input: ['3,23,3,24,1002,24,10,24,1002,23,-1,23,101,5,23,23,1,24,23,23,4,23,99,0,0'],
        expected: 'Highest signal from thrusters: 54321',
      },
      {
        description: 'finds the highest signal for phase sequence 1,0,4,3,2',
        input: ['3,31,3,32,1002,32,10,32,1001,31,-2,31,1007,31,0,33,1002,33,7,33,1,33,31,31,1,32,31,31,4,31,99,0,0,0'],
        expected: 'Highest signal from thrusters: 65210',
      },
    ])('$description', ({ input, expected }) => {
      // Arrange
      instance.input = input;
      instance.preChallenge();

      // Act
      const result = instance.part1();

      // Assert
      expect(result).toBe(expected);
    });
  });

  describe('part2', () => {
    it('finds the highest signal for phase sequence 9,8,7,6,5 (feedback loop)', () => {
      // Arrange
      instance.input = ['3,26,1001,26,-4,26,3,27,1002,27,2,27,1,27,26,27,4,27,1001,28,-1,28,1005,28,6,99,0,0,5'];
      instance.preChallenge();

      // Act
      const result = instance.part2();

      // Assert
      expect(result).toBe('Highest signal from thrusters: 139629729');
    });

    it('finds the highest signal for phase sequence 9,7,8,5,6 (feedback loop)', () => {
      // Arrange
      instance.input = ['3,52,1001,52,-5,52,3,53,1,52,56,54,1007,54,5,55,1005,55,26,1001,54,-5,54,1105,1,12,1,53,54,53,1008,54,0,55,1001,55,1,55,2,53,55,53,4,53,1001,56,-1,56,1005,56,6,99,0,0,0,0,10'];
      instance.preChallenge();

      // Act
      const result = instance.part2();

      // Assert
      expect(result).toBe('Highest signal from thrusters: 18216');
    });
  });
});
