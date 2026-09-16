import { year2016day17 } from '../day17';

describe('2016 day17', () => {
  describe('part1', () => {
    it.each([
      ['ihgpwlah', 'DDRRRD'],
      ['kglvqrro', 'DDUDRLRRUDRD'],
      ['ulqzkmiv', 'DRURDRUDDLLDLUURRDULRLDUUDDDRR'],
    ])('finds the shortest path for passcode %s', (passcode, expectedPath) => {
      // Arrange
      const dayInstance = new year2016day17();
      dayInstance.input = [passcode];

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe(`Shortest path to the vault: ${expectedPath}`);
    });
  });

  describe('part2', () => {
    it.each([
      ['ihgpwlah', 370],
      ['kglvqrro', 492],
      ['ulqzkmiv', 830],
    ])('finds the longest path length for passcode %s', (passcode, expectedLength) => {
      // Arrange
      const dayInstance = new year2016day17();
      dayInstance.input = [passcode];

      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe(`Length of the longest path to the vault: ${expectedLength}`);
    });
  });
});
