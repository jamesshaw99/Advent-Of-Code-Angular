import { year2022day11 } from '../day11';

describe('2022 day11', () => {
  const officialInput = [
    'Monkey 0:',
    '  Starting items: 79, 98',
    '  Operation: new = old * 19',
    '  Test: divisible by 23',
    '    If true: throw to monkey 2',
    '    If false: throw to monkey 3',
    '',
    'Monkey 1:',
    '  Starting items: 54, 65, 75, 74',
    '  Operation: new = old + 6',
    '  Test: divisible by 19',
    '    If true: throw to monkey 2',
    '    If false: throw to monkey 0',
    '',
    'Monkey 2:',
    '  Starting items: 79, 60, 97',
    '  Operation: new = old * old',
    '  Test: divisible by 13',
    '    If true: throw to monkey 1',
    '    If false: throw to monkey 3',
    '',
    'Monkey 3:',
    '  Starting items: 74',
    '  Operation: new = old + 3',
    '  Test: divisible by 17',
    '    If true: throw to monkey 0',
    '    If false: throw to monkey 1',
  ];

  let dayInstance: year2022day11;

  beforeEach(() => {
    // Arrange
    dayInstance = new year2022day11();
    dayInstance.input = officialInput;
  });

  describe('part1', () => {
    it('computes monkey business after 20 rounds with worry dividing by 3', () => {
      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Monkey business: 10605');
    });
  });

  describe('part2', () => {
    it('computes monkey business after 10000 rounds without worry relief', () => {
      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Monkey business: 2713310158');
    });
  });
});
