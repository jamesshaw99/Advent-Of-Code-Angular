import { year2022day21 } from '../day21';

describe('2022 day21', () => {
  const officialInput = [
    'root: pppw + sjmn',
    'dbpl: 5',
    'cczh: sllz + lgvd',
    'zczc: 2',
    'ptdq: humn - dvpt',
    'dvpt: 3',
    'lfqf: 4',
    'humn: 5',
    'ljgn: 2',
    'sjmn: drzm * dbpl',
    'sllz: 4',
    'pppw: cczh / lfqf',
    'lgvd: ljgn * ptdq',
    'drzm: hmdt - zczc',
    'hmdt: 32',
  ];

  let dayInstance: year2022day21;

  beforeEach(() => {
    // Arrange
    dayInstance = new year2022day21();
    dayInstance.input = officialInput;
  });

  describe('part1', () => {
    it('evaluates the number the root monkey yells', () => {
      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Root yells: 152');
    });
  });

  describe('part2', () => {
    it('solves for the number humn must yell so both sides of root match', () => {
      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Value humn must yell: 301');
    });
  });
});
