import { year2024day7 } from '../day7';

describe('2024 day7', () => {
  let dayInstance: year2024day7;

  beforeEach(() => {
    dayInstance = new year2024day7();
    dayInstance.input = [
      '190: 10 19',
      '3267: 81 40 27',
      '83: 17 5',
      '156: 15 6',
      '7290: 6 8 6 15',
      '161011: 16 10 13',
      '192: 17 8 14',
      '21037: 9 7 18 13',
      '292: 11 6 16 20',
    ];
  });

  it('should correctly evaluate expressions with + and *', () => {
    // Arrange
    const numbers = [10, 19];
    const operators = ['*'];

    // Act
    const result = dayInstance.evaluateExpression(numbers, operators);

    // Assert
    expect(result).toBe(190);
  });

  it('should correctly evaluate expressions with ||', () => {
    // Arrange
    const numbers = [15, 6];
    const operators = ['||'];

    // Act
    const result = dayInstance.evaluateExpression(numbers, operators);

    // Assert
    expect(result).toBe(156);
  });

  it('should generate all operator combinations correctly', () => {
    // Act
    const combinations = dayInstance.generateOperators(2);

    // Assert
    expect(combinations).toEqual([
      ['+', '+'],
      ['+', '*'],
      ['+', '||'],
      ['*', '+'],
      ['*', '*'],
      ['*', '||'],
      ['||', '+'],
      ['||', '*'],
      ['||', '||'],
    ]);
  });

  it('should calculate part1 correctly', () => {
    // Act
    const result = dayInstance.part1();

    // Assert
    expect(result).toBe('Total Calibration Result: 3749');
  });

  it('should calculate part2 correctly', () => {
    // Act
    const result = dayInstance.part2();

    // Assert
    expect(result).toBe('Total Calibration Result: 11387');
  });
});
