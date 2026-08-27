import { year2017day21 } from '../day21';

describe('2017 day21', () => {
  const sampleRules = [
    '../.# => ##./#../...',
    '.#./..#/### => #..#/..../..../#..#',
  ];

  describe('countAfterIterations', () => {
    it('counts 12 lit pixels after 2 iterations of the official sample rules', () => {
      // Arrange
      const dayInstance = new year2017day21();
      dayInstance.input = sampleRules;

      // Act
      const result = dayInstance.countAfterIterations(sampleRules, 2);

      // Assert
      expect(result).toBe(12);
    });
  });
});
