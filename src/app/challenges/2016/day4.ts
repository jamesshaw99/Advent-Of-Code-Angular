import { day } from '../../helpers/day';

interface Room {
  encryptedName: string;
  sectorId: number;
  checksum: string;
}

function parseRoom(line: string): Room {
  const match = line.match(/^([a-z-]+)-(\d+)\[([a-z]+)]$/)!;
  return { encryptedName: match[1], sectorId: Number(match[2]), checksum: match[3] };
}

/**
 * Computes a room's checksum: the 5 most common letters in its encrypted name (dashes
 * excluded), ties broken alphabetically, ordered by descending frequency.
 */
function computeChecksum(encryptedName: string): string {
  const counts = new Map<string, number>();
  for (const char of encryptedName) {
    if (char !== '-') {
      counts.set(char, (counts.get(char) ?? 0) + 1);
    }
  }

  return [...counts.entries()]
    .sort(([letterA, countA], [letterB, countB]) => countB - countA || letterA.localeCompare(letterB))
    .slice(0, 5)
    .map(([letter]) => letter)
    .join('');
}

function decryptName(encryptedName: string, sectorId: number): string {
  return encryptedName
    .split('')
    .map(char => (char === '-' ? ' ' : String.fromCharCode(((char.charCodeAt(0) - 97 + sectorId) % 26) + 97)))
    .join('');
}

export class year2016day4 extends day {
  override title = 'Security Through Obscurity';

  override part1(): string {
    const sectorIdSum = this.input
      .map(parseRoom)
      .filter(room => computeChecksum(room.encryptedName) === room.checksum)
      .reduce((sum, room) => sum + room.sectorId, 0);

    return `Sum of sector IDs of real rooms: ${sectorIdSum}`;
  }

  override part2(): string {
    const northPoleRoom = this.input
      .map(parseRoom)
      .filter(room => computeChecksum(room.encryptedName) === room.checksum)
      .find(room => decryptName(room.encryptedName, room.sectorId).includes('northpole'));

    return `Sector ID of the North Pole object storage room: ${northPoleRoom?.sectorId ?? 'not found'}`;
  }
}
