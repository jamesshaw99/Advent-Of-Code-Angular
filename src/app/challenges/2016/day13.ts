import { day } from '../../helpers/day';
import { bfs } from '../../helpers/graphSearch';
import { ORTHOGONAL_DIRECTIONS } from '../../helpers/grid';

const TARGET_X = 31;
const TARGET_Y = 39;
const PART2_STEP_LIMIT = 50;

function popcount(value: number): number {
  let count = 0;
  let remaining = value;
  while (remaining > 0) {
    count += remaining & 1;
    remaining >>= 1;
  }
  return count;
}

function isOpen(x: number, y: number, favoriteNumber: number): boolean {
  const value = x * x + 3 * x + 2 * x * y + y + y * y + favoriteNumber;
  return popcount(value) % 2 === 0;
}

function key(point: { x: number; y: number }): string {
  return `${point.x},${point.y}`;
}

function neighborsOf(favoriteNumber: number) {
  return (point: { x: number; y: number }): { x: number; y: number }[] =>
    ORTHOGONAL_DIRECTIONS.map(([dy, dx]) => ({ x: point.x + dx, y: point.y + dy })).filter(
      ({ x, y }) => x >= 0 && y >= 0 && isOpen(x, y, favoriteNumber)
    );
}

export class year2016day13 extends day {
  override title = 'A Maze of Twisty Little Cubicles';

  override part1(): string {
    const favoriteNumber = Number(this.input[0]);
    return `Fewest steps to reach ${TARGET_X},${TARGET_Y}: ${this.shortestPathTo(TARGET_X, TARGET_Y, favoriteNumber)}`;
  }

  override part2(): string {
    const favoriteNumber = Number(this.input[0]);
    return `Locations reachable within ${PART2_STEP_LIMIT} steps: ${this.reachableWithinSteps(PART2_STEP_LIMIT, favoriteNumber)}`;
  }

  shortestPathTo(x: number, y: number, favoriteNumber: number): number {
    const visited = bfs({ x: 1, y: 1 }, key, neighborsOf(favoriteNumber), point => point.x === x && point.y === y);
    return visited.get(`${x},${y}`)?.distance ?? -1;
  }

  reachableWithinSteps(steps: number, favoriteNumber: number): number {
    const visited = bfs({ x: 1, y: 1 }, key, neighborsOf(favoriteNumber));
    return [...visited.values()].filter(entry => entry.distance <= steps).length;
  }
}
