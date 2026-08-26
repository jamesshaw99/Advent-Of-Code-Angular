import { year2018day20 } from '../day20';

describe('2018 day20', () => {
  let instance: year2018day20;

  beforeEach(() => {
    instance = new year2018day20();
  });

  describe('part1', () => {
    it.each([
      ['^WNE$', 'Furthest room: 3 doors away'],
      ['^ENWWW(NEEE|SSE(EE|N))$', 'Furthest room: 10 doors away'],
      ['^ENNWSWW(NEWS|)SSSEEN(WNSE|)EE(SWEN|)NNN$', 'Furthest room: 18 doors away'],
      ['^ESSWWN(E|NNENN(EESS(WNSE|)SSS|WWWSSSSE(SW|NNNE)))$', 'Furthest room: 23 doors away'],
      [
        '^WSSEESWWWNW(S|NENNEEEENN(ESSSSW(NWSW|SSEN)|WSWWN(E|WWS(E|SS))))$',
        'Furthest room: 31 doors away',
      ],
    ])('finds the furthest room distance for %s', (input, expected) => {
      // Arrange
      instance.input = [input];
      instance.preChallenge();

      // Act
      const result = instance.part1();

      // Assert
      expect(result).toBe(expected);
    });
  });

  describe('part2', () => {
    it.each([['^WNE$', 'Rooms 1000+ doors away: 0']])(
      'finds the count of rooms 1000+ doors away for %s',
      (input, expected) => {
        // Arrange
        instance.input = [input];
        instance.preChallenge();

        // Act
        const result = instance.part2();

        // Assert
        expect(result).toBe(expected);
      }
    );
  });
});
