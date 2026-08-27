import { day } from '../../helpers/day';

interface RowScanResult {
  edge: number;
  walled: boolean;
}

export class year2018day17 extends day {
  override title = "Reservoir Research";
  private clay = new Set<string>();
  private water = new Map<string, string>();
  private minY = 0;
  private maxY = 0;
  private simulated = false;

  override preChallenge(): void {
    this.clay = new Set();
    this.water = new Map();
    this.minY = Infinity;
    this.maxY = -Infinity;
    this.simulated = false;

    this.input.forEach(line => {
      const match = line.match(/^([xy])=(\d+), ([xy])=(\d+)\.\.(\d+)$/);
      if (!match) {
        return;
      }
      const [, axis1, val1, , val2Start, val2End] = match;
      const fixed = Number(val1);
      const from = Number(val2Start);
      const to = Number(val2End);

      for (let i = from; i <= to; i++) {
        const x = axis1 === 'x' ? fixed : i;
        const y = axis1 === 'x' ? i : fixed;
        this.clay.add(`${x},${y}`);
        this.minY = Math.min(this.minY, y);
        this.maxY = Math.max(this.maxY, y);
      }
    });
  }

  override part1(): string {
    this.simulate();
    const count = this.countWater(cell => cell === '|' || cell === '~');
    return `Water reachable tiles: ${count}`;
  }

  override part2(): string {
    this.simulate();
    const count = this.countWater(cell => cell === '~');
    return `Settled water tiles: ${count}`;
  }

  private countWater(predicate: (cell: string) => boolean): number {
    let count = 0;
    for (const [key, cell] of this.water) {
      const y = Number(key.split(',')[1]);
      if (y >= this.minY && y <= this.maxY && predicate(cell)) {
        count++;
      }
    }
    return count;
  }

  private isClay(x: number, y: number): boolean {
    return this.clay.has(`${x},${y}`);
  }

  private simulate(): void {
    if (this.simulated) {
      return;
    }
    this.simulated = true;
    this.fill(500, 1);
  }

  /**
   * Resolves whether the column of water falling through `(x, y)` ends up
   * fully blocked (clay or settled water, so the flow above it can pool) or
   * flowing forever (drops past `maxY`, or spreads out and overflows an open
   * edge). Recurses downward first, so by the time a row's own fate is
   * decided every cell below it is already fully resolved — each cell is
   * therefore visited and marked exactly once (memoized via `water`),
   * unlike a worklist approach that has to revisit and rescan rows above a
   * spot once it settles later.
   */
  private fill(x: number, y: number): boolean {
    if (y > this.maxY) {
      return false;
    }
    if (this.isClay(x, y)) {
      return true;
    }

    const key = `${x},${y}`;
    if (this.water.has(key)) {
      return this.water.get(key) === '~';
    }

    if (!this.fill(x, y + 1)) {
      this.water.set(key, '|');
      return false;
    }

    const left = this.fillRow(x, y, -1);
    const right = this.fillRow(x, y, 1);
    const settled = left.walled && right.walled;

    for (let cx = left.edge; cx <= right.edge; cx++) {
      this.water.set(`${cx},${y}`, settled ? '~' : '|');
    }

    return settled;
  }

  private fillRow(x: number, y: number, direction: 1 | -1): RowScanResult {
    let cx = x;
    while (true) {
      if (this.isClay(cx + direction, y)) {
        return { edge: cx, walled: true };
      }
      if (!this.fill(cx + direction, y + 1)) {
        return { edge: cx + direction, walled: false };
      }
      cx += direction;
    }
  }
}
