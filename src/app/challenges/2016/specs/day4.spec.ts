import { year2016day4 } from '../day4';

describe('2016 day4', () => {
  describe('part1', () => {
    it('sums sector IDs of rooms whose checksum matches their letter frequencies', () => {
      // Arrange
      const dayInstance = new year2016day4();
      dayInstance.input = [
        'aaaaa-bbb-z-y-x-123[abxyz]',
        'a-b-c-d-e-f-g-h-987[abcde]',
        'not-a-real-room-404[oarel]',
      ];

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Sum of sector IDs of real rooms: 1514');
    });

    it('excludes rooms with a decoy checksum', () => {
      // Arrange
      const dayInstance = new year2016day4();
      dayInstance.input = ['totally-real-room-200[decoy]'];

      // Act
      const result = dayInstance.part1();

      // Assert
      expect(result).toBe('Sum of sector IDs of real rooms: 0');
    });
  });

  describe('part2', () => {
    it('finds the sector ID of the room that decrypts to a name containing "northpole"', () => {
      // Arrange
      const dayInstance = new year2016day4();
      dayInstance.input = ['qzmt-zixmtkozy-ivhz-343[cliff]', 'mnqsgonkd-1[ndgkm]'];

      // Act
      const result = dayInstance.part2();

      // Assert
      expect(result).toBe('Sector ID of the North Pole object storage room: 1');
    });
  });
});
