import { year2016day6 } from '../day6';

const SAMPLE = [
  'eedadn',
  'drvtee',
  'eandsr',
  'raavrd',
  'atevrs',
  'tsrnev',
  'sdttsa',
  'rasrtv',
  'nssdts',
  'ntnada',
  'svetve',
  'tesnvt',
  'vntsnd',
  'vrdear',
  'dvrsen',
  'enarar',
];

describe('2016 day6', () => {
  describe('part1', () => {
    it('builds the message from the most common character in each column', () => {
      // Arrange
      const dayInstance = new year2016day6();
      dayInstance.input = SAMPLE;

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Error-corrected message: easter');
    });
  });

  describe('part2', () => {
    it('builds the message from the least common character in each column', () => {
      // Arrange
      const dayInstance = new year2016day6();
      dayInstance.input = SAMPLE;

      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Error-corrected message using the modified repetition code: advent');
    });
  });
});
