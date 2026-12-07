import { countOccurrences } from '../collections';

describe('countOccurrences', () => {
  it('should count how often each item appears in an array', () => {
    // Arrange
    const items = [3, 1, 3, 2, 3, 1];

    // Act
    const result = countOccurrences(items);

    // Assert
    expect(Object.fromEntries(result)).toEqual({ 1: 2, 2: 1, 3: 3 });
  });

  it('should count the characters of a string', () => {
    // Act
    const result = countOccurrences('abbccc');

    // Assert
    expect([...result]).toEqual([['a', 1], ['b', 2], ['c', 3]]);
  });

  it('should count the values a generator yields', () => {
    // Arrange
    function* cells() {
      yield '0,0';
      yield '0,1';
      yield '0,0';
    }

    // Act
    const result = countOccurrences(cells());

    // Assert
    expect(result.get('0,0')).toBe(2);
    expect(result.get('0,1')).toBe(1);
  });

  it('should return an empty map for no items', () => {
    // Act
    const result = countOccurrences([]);

    // Assert
    expect(result.size).toBe(0);
  });
});
