import { year2017day18 } from '../day18';

describe('2017 day18', () => {
  describe('part1', () => {
    it('returns the last played frequency when a recover instruction triggers', () => {
      // Arrange
      const dayInstance = new year2017day18();
      dayInstance.input = [
        'set a 1',
        'add a 2',
        'mul a a',
        'mod a 5',
        'snd a',
        'set a 0',
        'rcv a',
        'jgz a -1',
        'set a 1',
        'jgz a -2',
      ];

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Recovered frequency: 4');
    });
  });

  describe('part2', () => {
    it('counts how many values program 1 sends before both programs deadlock', () => {
      // Arrange
      const dayInstance = new year2017day18();
      dayInstance.input = ['snd 1', 'snd 2', 'snd p', 'rcv a', 'rcv b', 'rcv c', 'rcv d'];

      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Values sent by program 1: 3');
    });
  });
});
