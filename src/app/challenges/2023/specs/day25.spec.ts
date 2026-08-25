import { year2023day25 } from '../day25';

describe('2023 day25', () => {
  const officialInput = [
    'jqt: rhn xhk nvd',
    'rsh: frs pzl lsr',
    'xhk: hfx',
    'cmg: qnr nvd lhk bvb',
    'rhn: xhk bvb hfx',
    'bvb: xhk hfx',
    'pzl: lsr hfx nvd',
    'qnr: nvd',
    'ntq: jqt hfx bvb xhk',
    'nvd: lhk',
    'lsr: lhk',
    'rzs: qnr cmg lsr rsh',
    'frs: qnr lhk lsr',
  ];

  describe('part1', () => {
    it('multiplies the sizes of the two groups formed by removing the 3-wire cut', () => {
      // Arrange
      const dayInstance = new year2023day25();
      dayInstance.input = officialInput;

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Product of group sizes: 54');
    });
  });

  describe('part2', () => {
    it('has no puzzle to solve (50th star, awarded automatically)', () => {
      // Arrange
      const dayInstance = new year2023day25();
      dayInstance.input = officialInput;

      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('I Won');
    });
  });
});
