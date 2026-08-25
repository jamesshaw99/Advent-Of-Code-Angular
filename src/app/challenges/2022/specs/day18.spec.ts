import { year2022day18 } from '../day18';

describe('2022 day18', () => {
  const officialInput = [
    '2,2,2',
    '1,2,2',
    '3,2,2',
    '2,1,2',
    '2,3,2',
    '2,2,1',
    '2,2,3',
    '2,2,4',
    '2,2,6',
    '1,2,5',
    '3,2,5',
    '2,1,5',
    '2,3,5',
  ];

  let dayInstance: year2022day18;

  beforeEach(() => {
    // Arrange
    dayInstance = new year2022day18();
    dayInstance.input = officialInput;
  });

  describe('part1', () => {
    it('sums the surface area of all cubes, including internal air pockets', () => {
      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Surface area: 64');
    });
  });

  describe('part2', () => {
    it('sums only the exterior surface area, excluding internal air pockets', () => {
      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Exterior surface area: 58');
    });
  });
});
