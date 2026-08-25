import { year2022day13 } from '../day13';

describe('2022 day13', () => {
  const officialInput = [
    '[1,1,3,1,1]',
    '[1,1,5,1,1]',
    '',
    '[[1],[2,3,4]]',
    '[[1],4]',
    '',
    '[9]',
    '[[8,7,6]]',
    '',
    '[[4,4],4,4]',
    '[[4,4],4,4,4]',
    '',
    '[7,7,7,7]',
    '[7,7,7]',
    '',
    '[]',
    '[3]',
    '',
    '[[[]]]',
    '[[]]',
    '',
    '[1,[2,[3,[4,[5,6,7]]]],8,9]',
    '[1,[2,[3,[4,[5,6,0]]]],8,9]',
  ];

  let dayInstance: year2022day13;

  beforeEach(() => {
    // Arrange
    dayInstance = new year2022day13();
    dayInstance.input = officialInput;
  });

  describe('part1', () => {
    it('sums the indices of pairs already in the right order', () => {
      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Sum of ordered pair indices: 13');
    });
  });

  describe('part2', () => {
    it('finds the decoder key from sorting all packets with the divider packets', () => {
      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Decoder key: 140');
    });
  });
});
