import { year2023day19 } from '../day19';

describe('2023 day19', () => {
  const officialInput = [
    'px{a<2006:qkq,m>2090:A,rfg}',
    'pv{a>1716:R,A}',
    'lnx{m>1548:A,A}',
    'rfg{s<537:gd,x>2440:R,A}',
    'qs{s>3448:A,lnx}',
    'qkq{x<1416:A,crn}',
    'crn{x>2662:A,R}',
    'in{s<1351:px,qqz}',
    'qqz{s>2770:qs,m<1801:hdj,R}',
    'gd{a>3333:R,R}',
    'hdj{m>838:A,pv}',
    '',
    '{x=787,m=2655,a=1222,s=2876}',
    '{x=1679,m=44,a=2067,s=496}',
    '{x=2036,m=264,a=79,s=2244}',
    '{x=2461,m=1339,a=466,s=291}',
    '{x=2127,m=1623,a=2188,s=1013}',
  ];

  describe('part1', () => {
    it('sums the ratings of parts that are accepted after running through the workflows', () => {
      // Arrange
      const dayInstance = new year2023day19();
      dayInstance.input = officialInput;

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Sum of accepted ratings: 19114');
    });
  });

  describe('part2', () => {
    it('counts the distinct rating combinations from 1-4000 that would be accepted', () => {
      // Arrange
      const dayInstance = new year2023day19();
      dayInstance.input = officialInput;

      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Distinct accepted combinations: 167409079868000');
    });
  });
});
