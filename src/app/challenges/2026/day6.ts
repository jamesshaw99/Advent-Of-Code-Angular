import { day } from '../../helpers/day';
import { bfs } from '../../helpers/graphSearch';

export type Point = [number, number];

export class year2026day6 extends day {
  override title = 'Obscured Airfield';
  readonly ANCHORS: [string, Point][] = [
    ['1', [47, 30]],
    ['2', [29, 59]],
    ['3', [56, 35]],
  ];
  wires = new Map<string, Set<string>>();

  override preChallenge(): void {
    this.wires = new Map();
    for (const line of this.input.map(text => text.trim()).filter(text => text.length > 0)) {
      const [light, others] = line.split('-');
      for (const other of others.split(',').map(id => id.trim()).filter(id => id.length > 0)) {
        this.connect(light.trim(), other);
      }
    }
  }

  override part1(): string {
    return `The light in the middle of the grid is ${this.middleLight()}`;
  }

  override part2(): string {
    const [x, y] = this.place('2026', this.ANCHORS);
    return `Light 2026 sits at ${x},${y}`;
  }

  connect(a: string, b: string): void {
    if (!this.wires.has(a)) {
      this.wires.set(a, new Set());
    }
    if (!this.wires.has(b)) {
      this.wires.set(b, new Set());
    }
    this.wires.get(a)!.add(b);
    this.wires.get(b)!.add(a);
  }

  corners(): string[] {
    return [...this.wires.entries()].filter(([, neighbours]) => neighbours.size === 2).map(([light]) => light);
  }

  distancesFrom(start: string): Map<string, number> {
    const visited = bfs(start, light => light, light => [...(this.wires.get(light) ?? [])]);
    return new Map([...visited].map(([light, { distance }]) => [light, distance]));
  }

  /**
   * In an n×n grid the corners are the only lights with exactly two wires, and the middle light
   * is the only one exactly n - 1 steps from every corner. A breadth-first search from each
   * corner gives those distances, so the middle is found in time linear in the number of lights.
   */
  middleLight(): string {
    if (this.wires.size === 1) {
      return [...this.wires.keys()][0];
    }

    const side = Math.round(Math.sqrt(this.wires.size));
    const target = side - 1;
    const cornerDistances = this.corners().map(corner => this.distancesFrom(corner));

    for (const light of this.wires.keys()) {
      if (cornerDistances.every(distances => distances.get(light) === target)) {
        return light;
      }
    }

    throw new Error('No light sits exactly in the middle of the grid');
  }

  /**
   * Gives every light a column and row in one fixed orientation. With corner `a` at (0, 0) and a
   * neighbouring corner `b` at (side - 1, 0), a light at (x, y) is x + y steps from `a` and
   * (side - 1 - x) + y steps from `b`, so both coordinates follow from those two distances.
   */
  gridCoordinates(): Map<string, Point> {
    const side = Math.round(Math.sqrt(this.wires.size));
    const edge = side - 1;
    const [cornerA, ...others] = this.corners();
    const fromA = this.distancesFrom(cornerA);
    const cornerB = others.find(corner => fromA.get(corner) === edge)!;
    const fromB = this.distancesFrom(cornerB);

    const coordinates = new Map<string, Point>();
    for (const light of this.wires.keys()) {
      const a = fromA.get(light)!;
      const b = fromB.get(light)!;
      coordinates.set(light, [(a - b + edge) / 2, (a + b - edge) / 2]);
    }
    return coordinates;
  }

  /**
   * Any flip, rotation, scale and shift of the grid is a linear map plus an offset, and three
   * anchor lights that are not in a line fix that map exactly, so it absorbs whichever
   * orientation `gridCoordinates` happened to pick. Writing the light's grid offset from the
   * first anchor in terms of the other two anchors' offsets (Cramer's rule) keeps everything in
   * integers until one final division by the determinant.
   */
  place(light: string, anchors: [string, Point][]): Point {
    const grid = this.gridCoordinates();
    const [[id0, target0], [id1, target1], [id2, target2]] = anchors;
    const origin = grid.get(id0)!;
    const offset = (id: string): Point => {
      const [x, y] = grid.get(id)!;
      return [x - origin[0], y - origin[1]];
    };

    const [ax, ay] = offset(id1);
    const [bx, by] = offset(id2);
    const [wx, wy] = offset(light);
    const determinant = ax * by - ay * bx;
    if (determinant === 0) {
      throw new Error('The anchor lights are in a line, so they do not fix the orientation');
    }

    const alongA = by * wx - bx * wy;
    const alongB = ax * wy - ay * wx;
    const towardsA: Point = [target1[0] - target0[0], target1[1] - target0[1]];
    const towardsB: Point = [target2[0] - target0[0], target2[1] - target0[1]];

    return [0, 1].map(axis =>
      target0[axis] + (alongA * towardsA[axis] + alongB * towardsB[axis]) / determinant
    ) as Point;
  }
}
