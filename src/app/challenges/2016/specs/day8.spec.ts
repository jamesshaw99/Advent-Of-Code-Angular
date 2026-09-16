import { year2016day8 } from '../day8';

describe('2016 day8', () => {
  describe('render', () => {
    it('simulates rect, rotate row, and rotate column against the AoC sample screen', () => {
      // Arrange
      const dayInstance = new year2016day8();
      dayInstance.input = ['rect 3x2', 'rotate column x=1 by 1', 'rotate row y=0 by 4', 'rotate column x=1 by 1'];

      // Act
      const result = dayInstance.render(7, 3);

      // Assert
      expect(result.map(row => row.map(lit => (lit ? '#' : '.')).join(''))).toEqual([
        '.#..#.#',
        '#.#....',
        '.#.....',
      ]);
    });
  });

  describe('part1', () => {
    it('counts the lit pixels on the 50x6 screen', () => {
      // Arrange
      const dayInstance = new year2016day8();
      dayInstance.input = ['rect 3x2'];

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Lit pixels: 6');
    });
  });

  describe('part2', () => {
    it('renders the screen as ASCII art', () => {
      // Arrange
      const dayInstance = new year2016day8();
      dayInstance.input = ['rect 2x1'];

      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result.split('\n')[1]).toBe('##................................................');
    });
  });
});
