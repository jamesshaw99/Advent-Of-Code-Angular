import { day } from '../../helpers/day';
import { bfs } from '../../helpers/graphSearch';
import { Point } from '../../models/point';

export class year2026day6 extends day {
  override title = 'Obscured Airfield';
  readonly ANCHORS: [string, Point][] = [
    ['1', { x: 47, y: 30 }],
    ['2', { x: 29, y: 59 }],
    ['3', { x: 56, y: 35 }],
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
    const { x, y } = this.place('2026', this.ANCHORS);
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
      coordinates.set(light, { x: (a - b + edge) / 2, y: (a + b - edge) / 2 });
    }
    return coordinates;
  }

  place(light: string, anchors: [string, Point][]): Point {
    const grid = this.gridCoordinates();
    const [[id0, target0], [id1, target1], [id2, target2]] = anchors;
    const origin = grid.get(id0)!;
    const offset = (id: string): Point => {
      const { x, y } = grid.get(id)!;
      return { x: x - origin.x, y: y - origin.y };
    };

    const a = offset(id1);
    const b = offset(id2);
    const w = offset(light);
    const determinant = a.x * b.y - a.y * b.x;
    if (determinant === 0) {
      throw new Error('The anchor lights are in a line, so they do not fix the orientation');
    }

    const alongA = b.y * w.x - b.x * w.y;
    const alongB = a.x * w.y - a.y * w.x;
    const towardsA: Point = { x: target1.x - target0.x, y: target1.y - target0.y };
    const towardsB: Point = { x: target2.x - target0.x, y: target2.y - target0.y };

    return {
      x: target0.x + (alongA * towardsA.x + alongB * towardsB.x) / determinant,
      y: target0.y + (alongA * towardsA.y + alongB * towardsB.y) / determinant,
    };
  }
}
