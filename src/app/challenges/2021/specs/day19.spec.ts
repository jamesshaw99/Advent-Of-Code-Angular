import { add3, Point3, ROTATIONS_24 } from '../../../helpers/vector3';
import { year2021day19 } from '../day19';

describe('2021 day19', () => {
  const scanner1LocalBeacons: Point3[] = [
    { x: 20, y: -80, z: 4 },
    { x: 77, y: 75, z: -35 },
    { x: 18, y: 36, z: -12 },
    { x: 80, y: -7, z: -2 },
    { x: -58, y: -15, z: -41 },
    { x: -56, y: -2, z: -70 },
    { x: -17, y: 43, z: -34 },
    { x: -50, y: -74, z: -12 },
    { x: 15, y: 48, z: -33 },
    { x: -47, y: 25, z: 7 },
    { x: 42, y: -49, z: 36 },
    { x: -7, y: 44, z: 80 },
    { x: -42, y: 41, z: -56 },
    { x: -28, y: -14, z: -40 },
    { x: -56, y: 36, z: 12 },
  ];

  const scanner0OnlyBeacons: Point3[] = [
    { x: 500, y: 501, z: 502 },
    { x: 503, y: -504, z: 505 },
    { x: -506, y: 507, z: 508 },
  ];

  const chosenRotation = ROTATIONS_24[5];
  const chosenOffset: Point3 = { x: 50, y: -30, z: 10 };
  const sharedCount = 12;

  const scanner0GlobalBeacons: Point3[] = [
    ...scanner0OnlyBeacons,
    ...scanner1LocalBeacons.slice(0, sharedCount).map((beacon) => add3(chosenRotation(beacon), chosenOffset)),
  ];

  const toLine = (p: Point3): string => `${p.x},${p.y},${p.z}`;

  const officialInput = [
    '--- scanner 0 ---',
    ...scanner0GlobalBeacons.map(toLine),
    '',
    '--- scanner 1 ---',
    ...scanner1LocalBeacons.map(toLine),
  ];

  const totalDistinctBeacons =
    scanner0OnlyBeacons.length + sharedCount + (scanner1LocalBeacons.length - sharedCount);

  let dayInstance: year2021day19;

  beforeEach(() => {
    // Arrange
    dayInstance = new year2021day19();
    dayInstance.input = officialInput;
    dayInstance.preChallenge();
  });

  describe('part1', () => {
    it('counts the distinct beacons across all resolved scanners', () => {
      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe(`Number of beacons: ${totalDistinctBeacons}`);
    });
  });

  describe('part2', () => {
    it('finds the largest Manhattan distance between resolved scanner positions', () => {
      // Act
      const result = dayInstance.part2();

      // Assert
      const expectedDistance = Math.abs(chosenOffset.x) + Math.abs(chosenOffset.y) + Math.abs(chosenOffset.z);
      expect(result).toBe(`Largest Manhattan distance: ${expectedDistance}`);
    });
  });
});
