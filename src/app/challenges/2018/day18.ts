import { day } from '../../helpers/day';
import { DIAGONAL_DIRECTIONS, gridNeighbors, parseCharGrid } from '../../helpers/grid';

const PART1_MINUTES = 10;
const PART2_MINUTES = 1_000_000_000;

export class year2018day18 extends day {
  override title = "Settlers of The North Pole";
  private grid: string[][] = [];

  override preChallenge(): void {
    this.grid = parseCharGrid(this.input);
  }

  override part1(): string {
    let grid = this.grid.map(row => [...row]);
    for (let minute = 0; minute < PART1_MINUTES; minute++) {
      grid = this.step(grid);
    }
    return `Resource value: ${this.resourceValue(grid)}`;
  }

  override part2(): string {
    const target = this.gridAtMinute(this.grid.map(row => [...row]), PART2_MINUTES);
    return `Resource value: ${this.resourceValue(target)}`;
  }

  /**
   * Simulates minute-by-minute until the current grid state repeats one seen
   * before, recording every state's serialized key along the way. Once the
   * repeat is found, the gap between the first occurrence and the repeat gives
   * the cycle length, letting the state at `targetMinute` be read straight out
   * of the already-recorded history instead of simulating a billion minutes.
   */
  private gridAtMinute(initialGrid: string[][], targetMinute: number): string[][] {
    let grid = initialGrid;
    const seenAtMinute = new Map<string, number>();
    const history: string[][][] = [];
    let minute = 0;

    while (true) {
      const key = this.serialize(grid);
      const cycleStart = seenAtMinute.get(key);
      if (cycleStart !== undefined) {
        const cycleLength = minute - cycleStart;
        const equivalentMinute = cycleStart + ((targetMinute - cycleStart) % cycleLength);
        return history[equivalentMinute];
      }
      seenAtMinute.set(key, minute);
      history.push(grid);

      if (minute === targetMinute) {
        return grid;
      }

      grid = this.step(grid);
      minute++;
    }
  }

  private step(grid: string[][]): string[][] {
    const rows = grid.length;
    const cols = grid[0].length;

    return grid.map((row, r) =>
      row.map((acre, c) => {
        const neighbors = gridNeighbors(r, c, rows, cols, DIAGONAL_DIRECTIONS).map(([nr, nc]) => grid[nr][nc]);
        const trees = neighbors.filter(cell => cell === '|').length;
        const lumberyards = neighbors.filter(cell => cell === '#').length;

        if (acre === '.') {
          return trees >= 3 ? '|' : '.';
        }
        if (acre === '|') {
          return lumberyards >= 3 ? '#' : '|';
        }
        return lumberyards >= 1 && trees >= 1 ? '#' : '.';
      })
    );
  }

  private resourceValue(grid: string[][]): number {
    const flat = grid.flat();
    const trees = flat.filter(cell => cell === '|').length;
    const lumberyards = flat.filter(cell => cell === '#').length;
    return trees * lumberyards;
  }

  private serialize(grid: string[][]): string {
    return grid.map(row => row.join('')).join('\n');
  }
}
