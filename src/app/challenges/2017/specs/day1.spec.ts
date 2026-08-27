import { year2017day1 } from '../day1';

describe('2017 day1', () => {
  describe('part1', () => {
    it('sums digits that match the next digit, wrapping around', () => {
      // Arrange
      const dayInstance = new year2017day1();
      dayInstance.input = ['1122'];

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Sum of digits matching the next digit: 3');
    });

    it('sums all digits when every digit matches the next digit', () => {
      // Arrange
      const dayInstance = new year2017day1();
      dayInstance.input = ['1111'];

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Sum of digits matching the next digit: 4');
    });

    it('returns 0 when no digit matches the next digit', () => {
      // Arrange
      const dayInstance = new year2017day1();
      dayInstance.input = ['1234'];

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Sum of digits matching the next digit: 0');
    });

    it('sums matching digits including the wraparound pair', () => {
      // Arrange
      const dayInstance = new year2017day1();
      dayInstance.input = ['91212129'];

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Sum of digits matching the next digit: 9');
    });
  });

  describe('part2', () => {
    it('sums digits that match the digit halfway around the list', () => {
      // Arrange
      const dayInstance = new year2017day1();
      dayInstance.input = ['1212'];

      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Sum of digits matching the halfway digit: 6');
    });

    it('returns 0 when no digit matches its halfway partner', () => {
      // Arrange
      const dayInstance = new year2017day1();
      dayInstance.input = ['1221'];

      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Sum of digits matching the halfway digit: 0');
    });

    it('sums matching digits for a longer list', () => {
      // Arrange
      const dayInstance = new year2017day1();
      dayInstance.input = ['123425'];

      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Sum of digits matching the halfway digit: 4');
    });

    it('sums all digits when every digit matches its halfway partner', () => {
      // Arrange
      const dayInstance = new year2017day1();
      dayInstance.input = ['123123'];

      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Sum of digits matching the halfway digit: 12');
    });

    it('sums matching digits for an eight digit list', () => {
      // Arrange
      const dayInstance = new year2017day1();
      dayInstance.input = ['12131415'];

      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Sum of digits matching the halfway digit: 4');
    });
  });
});
