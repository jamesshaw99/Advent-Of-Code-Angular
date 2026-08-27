import { year2017day7 } from '../day7';

describe('2017 day7', () => {
  const officialInput = [
    'pbga (66)',
    'xhth (57)',
    'ebii (61)',
    'havc (66)',
    'ktlj (57)',
    'fwft (72) -> ktlj, cntj, xhth',
    'qoyq (66)',
    'padx (45) -> pbga, havc, qoyq',
    'tknk (41) -> ugml, padx, fwft',
    'jptl (61)',
    'ugml (68) -> gyxo, ebii, jptl',
    'gyxo (61)',
    'cntj (57)',
  ];

  describe('part1', () => {
    it('finds the program name that is never listed as a child of another program', () => {
      // Arrange
      const dayInstance = new year2017day7();
      dayInstance.input = officialInput;

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Root program name: tknk');
    });
  });

  describe('part2', () => {
    it('finds the corrected weight of the single unbalanced program', () => {
      // Arrange
      const dayInstance = new year2017day7();
      dayInstance.input = officialInput;

      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Corrected weight of the unbalanced program: 60');
    });
  });
});
