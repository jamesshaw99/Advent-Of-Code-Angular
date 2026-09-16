import { md5 } from '../md5';

describe('md5', () => {
  it('hashes the empty string', () => {
    // Arrange
    const input = '';

    // Act
    const result = md5(input);

    // Assert
    expect(result).toBe('d41d8cd98f00b204e9800998ecf8427e');
  });

  it('hashes a short ASCII string', () => {
    // Arrange
    const input = 'abc';

    // Act
    const result = md5(input);

    // Assert
    expect(result).toBe('900150983cd24fb0d6963f7d28e17f72');
  });

  it('hashes a string requiring multiple 512-bit chunks', () => {
    // Arrange
    const input = 'abcdbcdecdefdefgefghfghighijhijkijkljklmklmnlmnomnopnopq';

    // Act
    const result = md5(input);

    // Assert
    expect(result).toBe('8215ef0796a20bcaaae116d3876c664a');
  });

  it('hashes the AoC 2016 day5 sample door id with index 0', () => {
    // Arrange
    const input = 'abc0';

    // Act
    const result = md5(input);

    // Assert
    expect(result).toBe('577571be4de9dcce85a041ba0410f29f');
  });

  it('hashes the AoC 2016 day5 sample door id with the index that produces the first matching hash', () => {
    // Arrange
    const input = 'abc3231929';

    // Act
    const result = md5(input);

    // Assert
    expect(result.startsWith('00000')).toBe(true);
  });
});
