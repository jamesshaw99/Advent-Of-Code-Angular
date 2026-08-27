import { day } from '../../helpers/day';
import { UnionFind } from '../../helpers/unionFind';

interface Point4 {
  x: number;
  y: number;
  z: number;
  w: number;
}

export class year2018day25 extends day {
  override title = "Four-Dimensional Adventure";
  private points: Point4[] = [];

  override preChallenge(): void {
    this.points = this.input.filter(line => line.trim().length > 0).map(line => this.parsePoint(line));
  }

  override part1(): string {
    const unionFind = new UnionFind(this.points.length);

    for (let i = 0; i < this.points.length; i++) {
      for (let j = i + 1; j < this.points.length; j++) {
        if (this.manhattan4(this.points[i], this.points[j]) <= 3) {
          unionFind.union(i, j);
        }
      }
    }

    return `Constellations: ${unionFind.getComponentSizes().length}`;
  }

  override part2(): string {
    return 'Merry Christmas!';
  }

  private parsePoint(line: string): Point4 {
    const [x, y, z, w] = line.split(',').map(Number);
    return { x, y, z, w };
  }

  private manhattan4(a: Point4, b: Point4): number {
    return Math.abs(a.x - b.x) + Math.abs(a.y - b.y) + Math.abs(a.z - b.z) + Math.abs(a.w - b.w);
  }
}
