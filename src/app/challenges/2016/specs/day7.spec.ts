import { year2016day7 } from '../day7';

describe('2016 day7', () => {
  describe('part1', () => {
    it('supports TLS when an ABBA appears outside brackets and none inside', () => {
      // Arrange
      const dayInstance = new year2016day7();
      dayInstance.input = ['abba[mnop]qrst'];

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('IPs supporting TLS: 1');
    });

    it('rejects TLS when an ABBA appears inside brackets', () => {
      // Arrange
      const dayInstance = new year2016day7();
      dayInstance.input = ['abcd[bddb]xyyx'];

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('IPs supporting TLS: 0');
    });

    it('rejects TLS when there is no ABBA at all', () => {
      // Arrange
      const dayInstance = new year2016day7();
      dayInstance.input = ['aaaa[qwer]tyui'];

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('IPs supporting TLS: 0');
    });

    it('supports TLS when an ABBA outside brackets follows a separate bracketed group', () => {
      // Arrange
      const dayInstance = new year2016day7();
      dayInstance.input = ['ioxxoj[asdfgh]zxcvbn'];

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('IPs supporting TLS: 1');
    });
  });

  describe('part2', () => {
    it('supports SSL when an ABA/BAB pair spans supernet and hypernet', () => {
      // Arrange
      const dayInstance = new year2016day7();
      dayInstance.input = ['aba[bab]xyz'];

      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('IPs supporting SSL: 1');
    });

    it('rejects SSL when no matching BAB exists in a hypernet', () => {
      // Arrange
      const dayInstance = new year2016day7();
      dayInstance.input = ['xyx[xyx]xyx'];

      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('IPs supporting SSL: 0');
    });

    it('supports SSL for a multi-segment address', () => {
      // Arrange
      const dayInstance = new year2016day7();
      dayInstance.input = ['aaa[kek]eke', 'zazbz[bzb]cdb'];

      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('IPs supporting SSL: 2');
    });
  });
});
