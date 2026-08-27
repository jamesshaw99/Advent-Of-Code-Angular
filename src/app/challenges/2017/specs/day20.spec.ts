import { year2017day20 } from '../day20';

describe('2017 day20', () => {
  describe('part1', () => {
    it('returns the index of the particle that stays closest to the origin long-term', () => {
      // Arrange
      const dayInstance = new year2017day20();
      dayInstance.input = ['p=< 3,0,0>, v=< 2,0,0>, a=<-1,0,0>', 'p=< 4,0,0>, v=< 0,0,0>, a=<-2,0,0>'];

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Index of the particle closest to the origin long-term: 0');
    });
  });

  describe('part2', () => {
    it('returns the count of particles remaining after simultaneous collisions are removed', () => {
      // Arrange
      const dayInstance = new year2017day20();
      dayInstance.input = [
        'p=<-6,0,0>, v=< 3,0,0>, a=< 0,0,0>',
        'p=<-4,0,0>, v=< 2,0,0>, a=< 0,0,0>',
        'p=<-2,0,0>, v=< 1,0,0>, a=< 0,0,0>',
        'p=< 3,0,0>, v=<-1,0,0>, a=< 0,0,0>',
      ];

      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Particles remaining after collisions: 1');
    });
  });
});
