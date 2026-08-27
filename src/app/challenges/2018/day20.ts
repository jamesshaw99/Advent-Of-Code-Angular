import { day } from '../../helpers/day';
import { bfs } from '../../helpers/graphSearch';
import { Point } from '../../models/point';

const DIRECTIONS: Record<string, Point> = {
  N: { x: 0, y: -1 },
  S: { x: 0, y: 1 },
  E: { x: 1, y: 0 },
  W: { x: -1, y: 0 },
};

export class year2018day20 extends day {
  override title = "A Regular Map";
  private regex = '';

  override preChallenge(): void {
    this.regex = this.input[0].replace(/^\^/, '').replace(/\$$/, '');
  }

  override part1(): string {
    const distances = this.buildDistances();
    const maxDistance = Math.max(...[...distances.values()].map((entry) => entry.distance));
    return `Furthest room: ${maxDistance} doors away`;
  }

  override part2(): string {
    const distances = this.buildDistances();
    const count = [...distances.values()].filter((entry) => entry.distance >= 1000).length;
    return `Rooms 1000+ doors away: ${count}`;
  }

  private buildDistances(): Map<string, { node: Point; distance: number }> {
    const adjacency = this.buildAdjacency();
    const key = (point: Point): string => `${point.x},${point.y}`;
    const neighbors = (point: Point): Point[] =>
      [...(adjacency.get(key(point)) ?? [])].map((neighborKey) => {
        const [x, y] = neighborKey.split(',').map(Number);
        return { x, y };
      });

    return bfs<Point>({ x: 0, y: 0 }, key, neighbors);
  }

  /**
   * Walks the branching regex describing every door in the facility, tracking the current
   * room on a position stack whenever a `(` group opens so that `|` alternatives and the
   * closing `)` can resume from the correct branch point.
   */
  private buildAdjacency(): Map<string, Set<string>> {
    const adjacency = new Map<string, Set<string>>();
    const key = (point: Point): string => `${point.x},${point.y}`;
    const addDoor = (from: Point, to: Point): void => {
      const fromKey = key(from);
      const toKey = key(to);
      if (!adjacency.has(fromKey)) {
        adjacency.set(fromKey, new Set());
      }
      if (!adjacency.has(toKey)) {
        adjacency.set(toKey, new Set());
      }
      adjacency.get(fromKey)!.add(toKey);
      adjacency.get(toKey)!.add(fromKey);
    };

    let current: Point = { x: 0, y: 0 };
    const stack: Point[] = [];

    for (const char of this.regex) {
      const direction = DIRECTIONS[char];
      if (direction) {
        const next: Point = { x: current.x + direction.x, y: current.y + direction.y };
        addDoor(current, next);
        current = next;
      } else if (char === '(') {
        stack.push(current);
      } else if (char === '|') {
        current = stack[stack.length - 1];
      } else if (char === ')') {
        stack.pop();
      }
    }

    return adjacency;
  }
}
