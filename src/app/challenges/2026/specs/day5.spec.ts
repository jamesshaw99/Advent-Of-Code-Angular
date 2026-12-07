import { year2026day5 } from '../day5';

describe('2026 day 5', () => {
  let instance: year2026day5;

  beforeEach(() => {
    instance = new year2026day5();
    instance.input = ['[9] [*9] [/2] [1->9] [oct] [bksp]'];
    instance.preChallenge();
  });

  describe('preChallenge', () => {
    it('should parse every kind of button', () => {
      // Assert
      expect(instance.buttons).toEqual([
        { kind: 'append', digits: '9' },
        { kind: 'multiply', factor: 9n },
        { kind: 'divide', divisor: 2n },
        { kind: 'replace', from: '1', to: '9' },
        { kind: 'oct' },
        { kind: 'bksp' },
      ]);
    });

    it('should find buttons spread across several lines', () => {
      // Arrange
      instance.input = ['[12]', '[*3] [10->7]'];

      // Act
      instance.preChallenge();

      // Assert
      expect(instance.buttons).toEqual([
        { kind: 'append', digits: '12' },
        { kind: 'multiply', factor: 3n },
        { kind: 'replace', from: '10', to: '7' },
      ]);
    });
  });

  describe('challenges', () => {
    it('should sum every number reachable in three presses in part 1', () => {
      // Act
      const result = instance.part1();

      // Assert
      expect(result).toBe('The reachable numbers sum to 4268');
    });

    it('should sum every number a four-digit screen can reach in part 2', () => {
      // Act
      const result = instance.part2();

      // Assert
      expect(result).toBe('Every number the four-digit screen can show sums to 35332647');
    });
  });

  describe('press', () => {
    it.each([
      { description: 'append to 0 replaces it', value: '0', label: '3', expected: '3' },
      { description: 'append to a number adds digits', value: '3', label: '3', expected: '33' },
      { description: 'multiply 0 stays 0', value: '0', label: '*11', expected: '0' },
      { description: 'multiply', value: '123', label: '*11', expected: '1353' },
      { description: 'divide rounds down', value: '118', label: '/7', expected: '16' },
      { description: 'divide again', value: '16', label: '/7', expected: '2' },
      { description: 'replace every match', value: '101', label: '1->8', expected: '808' },
      { description: 'replace the 0 on screen', value: '0', label: '0->8', expected: '8' },
      { description: 'replace that leaves leading zeros', value: '101', label: '1->0', expected: '0' },
      { description: 'oct', value: '123', label: 'oct', expected: '173' },
      { description: 'oct again', value: '173', label: 'oct', expected: '255' },
      { description: 'bksp drops the last digit', value: '26', label: 'bksp', expected: '2' },
      { description: 'bksp on one digit gives 0', value: '2', label: 'bksp', expected: '0' },
      { description: 'bksp on 0 stays 0', value: '0', label: 'bksp', expected: '0' },
    ])('should handle $description', ({ value, label, expected }) => {
      // Arrange
      const button = instance.parseButton(label);

      // Act
      const result = instance.press(value, button);

      // Assert
      expect(result).toBe(expected);
    });
  });

  describe('reachable', () => {
    it('should list exactly the example numbers for three presses', () => {
      // Act
      const result = instance.reachable(3);

      // Assert
      expect([...result].map(Number).sort((a, b) => a - b)).toEqual([
        0, 1, 2, 4, 5, 8, 9, 11, 13, 36, 40, 49, 81, 89, 99, 119, 121, 143, 729, 819, 891, 999,
      ]);
    });

    it('should ignore a press that would push the screen past its limit', () => {
      // Arrange
      instance.input = ['[4096] [*2]'];
      instance.preChallenge();

      // Act
      const result = instance.reachable(Infinity, 9999n);

      // Assert
      expect([...result].sort()).toEqual(['0', '4096', '8192']);
    });
  });
});
