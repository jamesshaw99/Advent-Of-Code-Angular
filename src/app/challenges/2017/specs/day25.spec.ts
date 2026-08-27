import { year2017day25 } from '../day25';

describe('2017 day25', () => {
  const sampleBlueprint = [
    'Begin in state A.',
    'Perform a diagnostic checksum after 6 steps.',
    '',
    'In state A:',
    '  If the current value is 0:',
    '    - Write the value 1.',
    '    - Move one slot to the right.',
    '    - Continue with state B.',
    '  If the current value is 1:',
    '    - Write the value 0.',
    '    - Move one slot to the left.',
    '    - Continue with state B.',
    '',
    'In state B:',
    '  If the current value is 0:',
    '    - Write the value 1.',
    '    - Move one slot to the left.',
    '    - Continue with state A.',
    '  If the current value is 1:',
    '    - Write the value 1.',
    '    - Move one slot to the right.',
    '    - Continue with state A.',
  ];

  describe('part1', () => {
    it('computes the diagnostic checksum after running the official sample blueprint', () => {
      // Arrange
      const dayInstance = new year2017day25();
      dayInstance.input = sampleBlueprint;

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Diagnostic checksum: 3');
    });
  });

  describe('part2', () => {
    it('returns the traditional free part2 result with no computation', () => {
      // Arrange
      const dayInstance = new year2017day25();
      dayInstance.input = sampleBlueprint;

      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('I Won');
    });
  });
});
