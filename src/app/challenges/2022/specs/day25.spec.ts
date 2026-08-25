import { year2022day25 } from '../day25';

describe('2022 day25', () => {
  const officialInput = [
    '1=-0-2',
    '12111',
    '2=0=',
    '21',
    '2=01',
    '111',
    '20012',
    '112',
    '1=-1=',
    '1-12',
    '12',
    '1=',
    '122',
  ];

  let dayInstance: year2022day25;

  beforeEach(() => {
    // Arrange
    dayInstance = new year2022day25();
    dayInstance.input = officialInput;
  });

  describe('part1', () => {
    it('converts the SNAFU sum of all fuel requirements back to SNAFU', () => {
      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('SNAFU sum: 2=-1=0');
    });
  });
});
