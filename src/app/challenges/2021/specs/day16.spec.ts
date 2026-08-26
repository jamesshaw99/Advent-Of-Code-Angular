import { year2021day16 } from '../day16';

describe('2021 day16', () => {
  let dayInstance: year2021day16;

  beforeEach(() => {
    dayInstance = new year2021day16();
  });

  describe('part1', () => {
    it.each([
      ['8A004A801A8002F478', 16],
      ['620080001611562C8802118E34', 12],
      ['C0015000016115A2E0802F182340', 23],
      ['A0016C880162017C3686B18A3D4780', 31],
    ])('sums the version numbers for %s to %i', (hex, expected) => {
      // Arrange
      dayInstance.input = [hex];
      dayInstance.preChallenge();
      // Act
      const result = dayInstance.part1();
      // Assert
      expect(result).toBe(`Sum of version numbers: ${expected}`);
    });
  });

  describe('part2', () => {
    it.each([
      ['C200B40A82', 3],
      ['04005AC33890', 54],
      ['880086C3E88112', 7],
      ['CE00C43D881120', 9],
      ['D8005AC2A8F0', 1],
      ['F600BC2D8F', 0],
      ['9C005AC2F8F0', 0],
      ['9C0141080250320F1802104A08', 1],
    ])('evaluates %s to %i', (hex, expected) => {
      // Arrange
      dayInstance.input = [hex];
      dayInstance.preChallenge();
      // Act
      const result = dayInstance.part2();
      // Assert
      expect(result).toBe(`Evaluated expression: ${expected}`);
    });
  });
});
