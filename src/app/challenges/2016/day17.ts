import { day } from '../../helpers/day';
import { md5 } from '../../helpers/md5';

const DOOR_CHARS = new Set(['b', 'c', 'd', 'e', 'f']);
const MOVES: { letter: string; dx: number; dy: number }[] = [
  { letter: 'U', dx: 0, dy: -1 },
  { letter: 'D', dx: 0, dy: 1 },
  { letter: 'L', dx: -1, dy: 0 },
  { letter: 'R', dx: 1, dy: 0 },
];

function openDoors(passcode: string, path: string): boolean[] {
  const hash = md5(passcode + path);
  return [...hash.slice(0, 4)].map(char => DOOR_CHARS.has(char));
}

export class year2016day17 extends day {
  override title = 'Two Steps Forward';

  override part1(): string {
    return `Shortest path to the vault: ${this.findShortestPath(this.input[0])}`;
  }

  override part2(): string {
    return `Length of the longest path to the vault: ${this.findLongestPathLength(this.input[0])}`;
  }

  findShortestPath(passcode: string): string {
    const queue: { x: number; y: number; path: string }[] = [{ x: 0, y: 0, path: '' }];
    let head = 0;

    while (head < queue.length) {
      const { x, y, path } = queue[head++];
      if (x === 3 && y === 3) {
        return path;
      }

      const doors = openDoors(passcode, path);
      for (let i = 0; i < MOVES.length; i++) {
        if (!doors[i]) {
          continue;
        }
        const { letter, dx, dy } = MOVES[i];
        const nextX = x + dx;
        const nextY = y + dy;
        if (nextX >= 0 && nextX <= 3 && nextY >= 0 && nextY <= 3) {
          queue.push({ x: nextX, y: nextY, path: path + letter });
        }
      }
    }

    return '';
  }

  findLongestPathLength(passcode: string): number {
    let longest = -1;

    const explore = (x: number, y: number, path: string): void => {
      if (x === 3 && y === 3) {
        longest = Math.max(longest, path.length);
        return;
      }

      const doors = openDoors(passcode, path);
      for (let i = 0; i < MOVES.length; i++) {
        if (!doors[i]) {
          continue;
        }
        const { letter, dx, dy } = MOVES[i];
        const nextX = x + dx;
        const nextY = y + dy;
        if (nextX >= 0 && nextX <= 3 && nextY >= 0 && nextY <= 3) {
          explore(nextX, nextY, path + letter);
        }
      }
    };

    explore(0, 0, '');
    return longest;
  }
}
