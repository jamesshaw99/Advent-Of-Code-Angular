import { year2021day18 } from '../day18';

describe('2021 day18', () => {
  const officialInput = [
    '[[[0,[5,8]],[[1,7],[9,6]]],[[4,[1,2]],[[1,4],2]]]',
    '[[[5,[2,8]],4],[5,[[9,9],0]]]',
    '[6,[[[6,2],[5,6]],[[7,6],[4,7]]]]',
    '[[[6,[0,7]],[0,9]],[4,[9,[9,0]]]]',
    '[[[7,[6,4]],[3,[1,3]]],[[[5,5],1],9]]',
    '[[6,[[7,3],[3,2]]],[[[3,8],[5,7]],4]]',
    '[[[[5,4],[7,7]],8],[[8,3],8]]',
    '[[9,3],[[9,9],[6,[4,9]]]]',
    '[[2,[[7,7],7]],[[5,8],[[9,3],[0,2]]]]',
    '[[[[5,2],5],[8,[3,7]]],[[5,[7,5]],[4,4]]]',
  ];

  let dayInstance: year2021day18;

  beforeEach(() => {
    // Arrange
    dayInstance = new year2021day18();
    dayInstance.input = officialInput;
    dayInstance.preChallenge();
  });

  describe('part1', () => {
    it('finds the magnitude of the sum of all snailfish numbers', () => {
      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Magnitude of final sum: 4140');
    });
  });

  describe('part2', () => {
    it('finds the largest magnitude achievable from adding any two different numbers', () => {
      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Largest magnitude from any pair: 3993');
    });
  });

  describe('magnitude examples', () => {
    it.each([
      ['[[1,2],[[3,4],5]]', 143],
      ['[[[[0,7],4],[[7,8],[6,0]]],[8,1]]', 1384],
      ['[[[[1,1],[2,2]],[3,3]],[4,4]]', 445],
      ['[[[[3,0],[5,3]],[4,4]],[5,5]]', 791],
      ['[[[[5,0],[7,4]],[5,5]],[6,6]]', 1137],
      ['[[[[8,7],[7,7]],[[8,6],[7,7]]],[[[0,7],[6,6]],[8,7]]]', 3488],
    ])('computes the magnitude of an already-reduced number %s as %i', (line, expected) => {
      // Arrange
      dayInstance.input = [line];
      dayInstance.preChallenge();

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe(`Magnitude of final sum: ${expected}`);
    });
  });
});
