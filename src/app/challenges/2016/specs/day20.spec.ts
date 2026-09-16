import { year2016day20 } from '../day20';

describe('2016 day20', () => {
  describe('lowestAllowedIp', () => {
    it('finds the lowest allowed IP for the AoC sample ranges', () => {
      // Arrange
      const dayInstance = new year2016day20();
      dayInstance.input = ['5-8', '0-2', '4-7'];

      // Act
      const result = dayInstance.lowestAllowedIp();

      // Assert
      expect(result).toBe(3);
    });
  });

  describe('countAllowedIps', () => {
    it('counts the allowed IPs within a bounded range for the AoC sample ranges', () => {
      // Arrange
      const dayInstance = new year2016day20();
      dayInstance.input = ['5-8', '0-2', '4-7'];

      // Act
      const result = dayInstance.countAllowedIps(9);

      // Assert
      expect(result).toBe(2);
    });
  });

  describe('part1', () => {
    it('reports the lowest allowed IP', () => {
      // Arrange
      const dayInstance = new year2016day20();
      dayInstance.input = ['5-8', '0-2', '4-7'];

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Lowest allowed IP: 3');
    });
  });
});
