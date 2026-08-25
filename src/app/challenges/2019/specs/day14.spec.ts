import { year2019day14 } from '../day14';

describe('2019 day14', () => {
  let instance: year2019day14;

  beforeEach(() => {
    instance = new year2019day14();
  });

  describe('part1', () => {
    it.each([
      {
        description: 'computes ORE required for the simplest chain (31 ORE for 1 FUEL)',
        input: [
          '10 ORE => 10 A',
          '1 ORE => 1 B',
          '7 A, 1 B => 1 C',
          '7 A, 1 C => 1 D',
          '7 A, 1 D => 1 E',
          '7 A, 1 E => 1 FUEL',
        ],
        expected: 'ORE required for 1 FUEL: 31',
      },
      {
        description: 'computes ORE required for 1 FUEL (13312 ORE)',
        input: [
          '157 ORE => 5 NZVS',
          '165 ORE => 6 DCFZ',
          '44 XJWVT, 5 KHKGT, 1 QDVJ, 29 NZVS, 9 GPVTF, 48 HKGWZ => 1 FUEL',
          '12 HKGWZ, 1 GPVTF, 8 PSHF => 9 QDVJ',
          '179 ORE => 7 PSHF',
          '177 ORE => 5 HKGWZ',
          '7 DCFZ, 7 PSHF => 2 XJWVT',
          '165 ORE => 2 GPVTF',
          '3 DCFZ, 7 NZVS, 5 HKGWZ, 10 PSHF => 8 KHKGT',
        ],
        expected: 'ORE required for 1 FUEL: 13312',
      },
      {
        description: 'computes ORE required for 1 FUEL (2210736 ORE)',
        input: [
          '171 ORE => 8 CNZTR',
          '7 ZLQW, 3 BMBT, 9 XCVML, 26 XMNCF, 1 WPTQ, 2 MZWV, 1 RJRHP => 4 PLWSL',
          '114 ORE => 4 BHXH',
          '14 VRPVC => 6 BMBT',
          '6 BHXH, 18 KTJDG, 12 WPTQ, 7 PLWSL, 31 FHTLT, 37 ZDVW => 1 FUEL',
          '6 WPTQ, 2 BMBT, 8 ZLQW, 18 KTJDG, 1 XMNCF, 6 MZWV, 1 RJRHP => 6 FHTLT',
          '15 XDBXC, 2 LTCX, 1 VRPVC => 6 ZLQW',
          '13 WPTQ, 10 LTCX, 3 RJRHP, 14 XMNCF, 2 MZWV, 1 ZLQW => 1 ZDVW',
          '5 BMBT => 4 WPTQ',
          '189 ORE => 9 KTJDG',
          '1 MZWV, 17 XDBXC, 3 XCVML => 2 XMNCF',
          '12 VRPVC, 27 CNZTR => 2 XDBXC',
          '15 KTJDG, 12 BHXH => 5 XCVML',
          '3 BHXH, 2 VRPVC => 7 MZWV',
          '121 ORE => 7 VRPVC',
          '7 XCVML => 6 RJRHP',
          '5 BHXH, 4 VRPVC => 5 LTCX',
        ],
        expected: 'ORE required for 1 FUEL: 2210736',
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
    it('finds the max FUEL producible from 1 trillion ORE (82892753)', () => {
      // Arrange
      instance.input = [
        '157 ORE => 5 NZVS',
        '165 ORE => 6 DCFZ',
        '44 XJWVT, 5 KHKGT, 1 QDVJ, 29 NZVS, 9 GPVTF, 48 HKGWZ => 1 FUEL',
        '12 HKGWZ, 1 GPVTF, 8 PSHF => 9 QDVJ',
        '179 ORE => 7 PSHF',
        '177 ORE => 5 HKGWZ',
        '7 DCFZ, 7 PSHF => 2 XJWVT',
        '165 ORE => 2 GPVTF',
        '3 DCFZ, 7 NZVS, 5 HKGWZ, 10 PSHF => 8 KHKGT',
      ];
      instance.preChallenge();

      // Act
      const result = instance.part2();

      // Assert
      expect(result).toBe('Max FUEL producible from 1 trillion ORE: 82892753');
    });

    it('finds the max FUEL producible from 1 trillion ORE (460664)', () => {
      // Arrange
      instance.input = [
        '171 ORE => 8 CNZTR',
        '7 ZLQW, 3 BMBT, 9 XCVML, 26 XMNCF, 1 WPTQ, 2 MZWV, 1 RJRHP => 4 PLWSL',
        '114 ORE => 4 BHXH',
        '14 VRPVC => 6 BMBT',
        '6 BHXH, 18 KTJDG, 12 WPTQ, 7 PLWSL, 31 FHTLT, 37 ZDVW => 1 FUEL',
        '6 WPTQ, 2 BMBT, 8 ZLQW, 18 KTJDG, 1 XMNCF, 6 MZWV, 1 RJRHP => 6 FHTLT',
        '15 XDBXC, 2 LTCX, 1 VRPVC => 6 ZLQW',
        '13 WPTQ, 10 LTCX, 3 RJRHP, 14 XMNCF, 2 MZWV, 1 ZLQW => 1 ZDVW',
        '5 BMBT => 4 WPTQ',
        '189 ORE => 9 KTJDG',
        '1 MZWV, 17 XDBXC, 3 XCVML => 2 XMNCF',
        '12 VRPVC, 27 CNZTR => 2 XDBXC',
        '15 KTJDG, 12 BHXH => 5 XCVML',
        '3 BHXH, 2 VRPVC => 7 MZWV',
        '121 ORE => 7 VRPVC',
        '7 XCVML => 6 RJRHP',
        '5 BHXH, 4 VRPVC => 5 LTCX',
      ];
      instance.preChallenge();

      // Act
      const result = instance.part2();

      // Assert
      expect(result).toBe('Max FUEL producible from 1 trillion ORE: 460664');
    });
  });
});
