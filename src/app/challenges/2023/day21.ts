import { day } from "../../helpers/day";

const DIRECTIONS = [[-1, 0], [1, 0], [0, -1], [0, 1]];

export class year2023day21 extends day {
  override title = "Step Counter";
    override part1(): string {
        return `Reachable plots: ${this.countReachablePlots(64, false)}`;
    }

    override part2(): string {
        const grid = this.buildGrid();
        const size = grid.length;
        const steps = 26501365;
        const remainder = steps % size;

        const y0 = this.countReachablePlots(remainder, true);
        const y1 = this.countReachablePlots(remainder + size, true);
        const y2 = this.countReachablePlots(remainder + 2 * size, true);

        const a = (y2 - 2 * y1 + y0) / 2;
        const b = y1 - y0 - a;
        const c = y0;
        const n = Math.floor(steps / size);

        return `Reachable plots: ${a * n * n + b * n + c}`;
    }

    /**
     * Breadth-first-searches from the starting plot, counting garden plots reachable in exactly
     * `steps` moves (a plot at BFS distance d is reachable in exactly `steps` moves whenever
     * d <= steps and d shares steps' parity, since the elf can always waste a pair of moves
     * stepping back and forth). When `infinite` is true, the garden tiles infinitely in every
     * direction and out-of-bounds coordinates wrap via modulo into the same finite layout;
     * otherwise the grid's edges are treated as impassable boundaries.
     * @param steps the exact number of moves available
     * @param infinite whether the garden repeats infinitely beyond the input's edges
     * @returns the count of garden plots reachable in exactly `steps` moves
     */
    private countReachablePlots(steps: number, infinite: boolean): number {
        const grid = this.buildGrid();
        const start = this.findStart(grid);
        const height = grid.length;
        const width = grid[0].length;

        const visited = new Set<string>([`${start[0]},${start[1]}`]);
        const queue: [number, number, number][] = [[start[0], start[1], 0]];
        let head = 0;
        let count = steps % 2 === 0 ? 1 : 0;

        while (head < queue.length) {
            const [row, col, dist] = queue[head++];
            if (dist === steps) continue;

            for (const [dRow, dCol] of DIRECTIONS) {
                const nextRow = row + dRow;
                const nextCol = col + dCol;
                const key = `${nextRow},${nextCol}`;
                if (visited.has(key)) continue;

                const lookupRow = infinite ? ((nextRow % height) + height) % height : nextRow;
                const lookupCol = infinite ? ((nextCol % width) + width) % width : nextCol;
                if (lookupRow < 0 || lookupRow >= height || lookupCol < 0 || lookupCol >= width) continue;
                if (grid[lookupRow][lookupCol] === '#') continue;

                visited.add(key);
                const nextDist = dist + 1;
                queue.push([nextRow, nextCol, nextDist]);
                if (nextDist % 2 === steps % 2) count++;
            }
        }

        return count;
    }

    private findStart(grid: string[][]): [number, number] {
        for (let row = 0; row < grid.length; row++) {
            const col = grid[row].indexOf('S');
            if (col !== -1) return [row, col];
        }
        throw new Error('No starting position found');
    }

    private buildGrid(): string[][] {
        return this.input.map(line => line.split(''));
    }
}
