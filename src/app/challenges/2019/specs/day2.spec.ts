import { year2019day2 } from '../day2';

describe('2019 day2', () => {
  let instance: year2019day2;

  beforeEach(() => {
    instance = new year2019day2();
  });

  describe('preChallenge', () => {
    it('should store the first line of input as text', () => {
      // Arrange
      const mockInput = ['1,0,0,0,99', 'second line'];
      instance.input = mockInput;

      // Act
      instance.preChallenge();

      // Assert
      expect(instance.text).toBe('1,0,0,0,99');
    });

    it('should handle single line input', () => {
      // Arrange
      const mockInput = ['1,9,10,3,2,3,11,0,99,30,40,50'];
      instance.input = mockInput;

      // Act
      instance.preChallenge();

      // Assert
      expect(instance.text).toBe('1,9,10,3,2,3,11,0,99,30,40,50');
    });
  });

  describe('part1', () => {
    beforeEach(() => {
      // Arrange
      instance.text = '1,1,1,4,99,5,6,0,99';
    });

    it('should create ProgramExecutor with the input text', async () => {
      // Act
      const result = await instance.part1();

      // Assert
      expect(result).toBe('Value at position 0: 30');
    });
  });
});
