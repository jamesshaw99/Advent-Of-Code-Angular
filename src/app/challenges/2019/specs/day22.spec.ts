import { year2019day22 } from '../day22';

describe('2019 day22', () => {
  let instance: year2019day22;

  beforeEach(() => {
    instance = new year2019day22();
  });

  describe('part1', () => {
    it.each([
      {
        description: 'deals into new stack (reverses the deck)',
        techniques: ['deal into new stack'],
        expected: [9, 8, 7, 6, 5, 4, 3, 2, 1, 0],
      },
      {
        description: 'cuts N cards from the top',
        techniques: ['cut 3'],
        expected: [3, 4, 5, 6, 7, 8, 9, 0, 1, 2],
      },
      {
        description: 'cuts N cards from the bottom when N is negative',
        techniques: ['cut -4'],
        expected: [6, 7, 8, 9, 0, 1, 2, 3, 4, 5],
      },
      {
        description: 'deals with increment N',
        techniques: ['deal with increment 3'],
        expected: [0, 7, 4, 1, 8, 5, 2, 9, 6, 3],
      },
    ])('$description', ({ techniques, expected }) => {
      // Act
      const deck = instance.shuffleOnce(instance.initialDeck(10), techniques);

      // Assert
      expect(deck).toEqual(expected);
    });

    it('finds the position of a card after the full example shuffle sequence', () => {
      // Arrange
      instance.deckSize = 10;
      instance.targetCard = 6;
      instance.input = [
        'deal into new stack',
        'cut -2',
        'deal with increment 7',
        'cut 8',
        'cut -4',
        'deal with increment 7',
        'cut 3',
        'deal with increment 9',
        'deal with increment 3',
        'cut -1',
      ];
      instance.preChallenge();

      // Act
      const result = instance.part1();

      // Assert
      expect(result).toBe('Position of card 6: 9');
    });
  });

  describe('part2', () => {
    it('matches a brute-force simulation of a single repeat of the shuffle sequence', () => {
      // Arrange
      const techniques = ['deal with increment 7', 'deal into new stack', 'deal into new stack'];
      const expectedDeck = instance.shuffleOnce(instance.initialDeck(11), techniques);

      instance.input = techniques;
      instance.cardCount = 11n;
      instance.shuffleRepeats = 1n;

      // Act
      const results = Array.from({ length: 11 }, (_, position) => {
        instance.targetPosition = BigInt(position);
        return instance.part2();
      });

      // Assert
      results.forEach((result, position) => {
        expect(result).toBe(`Card at position ${position}: ${expectedDeck[position]}`);
      });
    });

    it('matches a brute-force simulation of several repeats of the shuffle sequence', () => {
      // Arrange
      const techniques = ['cut 4', 'deal with increment 7', 'deal into new stack', 'cut -3'];
      let expectedDeck = instance.initialDeck(13);
      for (let i = 0; i < 5; i++) {
        expectedDeck = instance.shuffleOnce(expectedDeck, techniques);
      }

      instance.input = techniques;
      instance.cardCount = 13n;
      instance.shuffleRepeats = 5n;

      // Act
      const results = Array.from({ length: 13 }, (_, position) => {
        instance.targetPosition = BigInt(position);
        return instance.part2();
      });

      // Assert
      results.forEach((result, position) => {
        expect(result).toBe(`Card at position ${position}: ${expectedDeck[position]}`);
      });
    });
  });
});
