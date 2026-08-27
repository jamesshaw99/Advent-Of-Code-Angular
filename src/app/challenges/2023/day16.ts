import { day } from "../../helpers/day";

interface Beam {
    row: number;
    col: number;
    dRow: number;
    dCol: number;
}

export class year2023day16 extends day {
  override title = "The Floor Will Be Lava";
    override part1(): string {
        const grid = this.buildGrid();
        const energized = this.countEnergized(grid, { row: 0, col: 0, dRow: 0, dCol: 1 });
        return `Energized tiles: ${energized}`;
    }

    override part2(): string {
        const grid = this.buildGrid();
        let best = 0;

        for (let col = 0; col < grid[0].length; col++) {
            best = Math.max(best, this.countEnergized(grid, { row: 0, col, dRow: 1, dCol: 0 }));
            best = Math.max(best, this.countEnergized(grid, { row: grid.length - 1, col, dRow: -1, dCol: 0 }));
        }
        for (let row = 0; row < grid.length; row++) {
            best = Math.max(best, this.countEnergized(grid, { row, col: 0, dRow: 0, dCol: 1 }));
            best = Math.max(best, this.countEnergized(grid, { row, col: grid[0].length - 1, dRow: 0, dCol: -1 }));
        }

        return `Best energized tiles: ${best}`;
    }

    /**
     * Simulates the beam bouncing through the contraption grid from the given starting beam,
     * following mirror/splitter rules until every beam either exits the grid or repeats a
     * previously-seen (position, direction) state, then returns the count of distinct tiles touched.
     * @param grid the contraption layout
     * @param start the beam's starting position and direction
     * @returns the number of distinct tiles the beam energizes
     */
    private countEnergized(grid: string[][], start: Beam): number {
        const seen = new Set<string>();
        const stack: Beam[] = [start];

        while (stack.length > 0) {
            const beam = stack.pop()!;
            if (beam.row < 0 || beam.row >= grid.length || beam.col < 0 || beam.col >= grid[0].length) continue;

            const key = `${beam.row},${beam.col},${beam.dRow},${beam.dCol}`;
            if (seen.has(key)) continue;
            seen.add(key);

            for (const nextDir of this.nextDirections(grid[beam.row][beam.col], beam.dRow, beam.dCol)) {
                stack.push({ row: beam.row + nextDir[0], col: beam.col + nextDir[1], dRow: nextDir[0], dCol: nextDir[1] });
            }
        }

        const energizedTiles = new Set<string>();
        for (const key of seen) {
            const [row, col] = key.split(',');
            energizedTiles.add(`${row},${col}`);
        }
        return energizedTiles.size;
    }

    private nextDirections(tile: string, dRow: number, dCol: number): [number, number][] {
        if (tile === '/') return [[-dCol, -dRow]];
        if (tile === '\\') return [[dCol, dRow]];
        if (tile === '|' && dCol !== 0) return [[-1, 0], [1, 0]];
        if (tile === '-' && dRow !== 0) return [[0, -1], [0, 1]];
        return [[dRow, dCol]];
    }

    private buildGrid(): string[][] {
        return this.input.map(line => line.split(''));
    }
}
