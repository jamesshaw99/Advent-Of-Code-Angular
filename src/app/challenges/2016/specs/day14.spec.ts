import { md5 } from '../../../helpers/md5';
import { year2016day14 } from '../day14';

describe('2016 day14', () => {
  describe('hashAt', () => {
    it('matches the documented stretched hash for salt "abc" index 0', () => {
      // Arrange
      const dayInstance = new year2016day14();

      // Act
      const result = dayInstance.hashAt(md5, 'abc', 0, 2016, new Map());

      // Assert
      expect(result).toBe('a107ff634856bb300138cac6568c0f24');
    });
  });

  describe('findNthKeyIndex', () => {
    it('finds the index of the first unstretched key for salt "abc"', () => {
      // Arrange
      const dayInstance = new year2016day14();

      // Act
      const result = dayInstance.findNthKeyIndex(md5, 'abc', 1, 0);

      // Assert
      expect(result).toBe(39);
    });

    it('finds the index of the first stretched key when using a reduced stretch count', () => {
      // Arrange
      const dayInstance = new year2016day14();

      // Act
      const result = dayInstance.findNthKeyIndex(md5, 'abc', 1, 1);

      // Assert
      expect(result).toBe(4083);
    });
  });

  describe('part1', () => {
    it(
      'finds the index of the 64th unstretched key for the AoC sample salt',
      async () => {
        // Arrange
        const dayInstance = new year2016day14();
        dayInstance.input = ['abc'];

        // Act
        const result = await dayInstance.part1();

        // Assert
        expect(result).toBe('Index that produces the 64th one-time pad key: 22728');
      },
      20000
    );
  });
});
