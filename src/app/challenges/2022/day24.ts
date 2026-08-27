import { day } from '../../helpers/day';
import { Point } from '../../models/point';

const MOVES: [number, number][] = [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]];

export class year2022day24 extends day {
  override title = "Blizzard Basin";
    override part1(): string {
        const { grid, start, end } = this.parseGrid();
        const time = this.shortestTime(grid, start, end, 0);

        return `Fewest minutes to reach the goal: ${time}`;
    }

    override part2(): string {
        const { grid, start, end } = this.parseGrid();
        const there = this.shortestTime(grid, start, end, 0);
        const back = this.shortestTime(grid, end, start, there);
        const thereAgain = this.shortestTime(grid, start, end, back);

        return `Fewest minutes for the full trip: ${thereAgain}`;
    }

    /**
     * Expands the frontier of reachable positions minute by minute (rather than a per-state
     * BFS) since every move costs exactly one minute; a cell is available at a given minute
     * purely by checking, for each blizzard direction, whether the analytic formula for that
     * direction's periodic motion places a blizzard there at that time — no need to simulate
     * blizzard movement step by step.
     * @param grid The full grid, including the wall border.
     * @param from Starting point (an opening in the top or bottom wall).
     * @param to Target point.
     * @param startTime Minute at which the trip begins.
     * @returns The minute at which `to` first becomes reachable.
     */
    private shortestTime(grid: string[][], from: Point, to: Point, startTime: number): number {
        const numRows = grid.length;
        const numCols = grid[0].length;
        const innerHeight = numRows - 2;
        const innerWidth = numCols - 2;

        const isOpen = (row: number, col: number, time: number): boolean => {
            if (row < 0 || row >= numRows || col < 0 || col >= numCols) {
                return false;
            }
            if (row === 0 || row === numRows - 1) {
                return grid[row][col] === '.';
            }

            const r = row - 1;
            const c = col - 1;
            const rightSource = grid[row][1 + ((c - time) % innerWidth + innerWidth) % innerWidth];
            const leftSource = grid[row][1 + ((c + time) % innerWidth + innerWidth) % innerWidth];
            const downSource = grid[1 + ((r - time) % innerHeight + innerHeight) % innerHeight][col];
            const upSource = grid[1 + ((r + time) % innerHeight + innerHeight) % innerHeight][col];

            return rightSource !== '>' && leftSource !== '<' && downSource !== 'v' && upSource !== '^';
        };

        let frontier = new Set<string>([`${from.x},${from.y}`]);
        let time = startTime;

        while (!frontier.has(`${to.x},${to.y}`)) {
            time++;
            const next = new Set<string>();

            for (const key of frontier) {
                const [col, row] = key.split(',').map(Number);
                for (const [dRow, dCol] of MOVES) {
                    const nextRow = row + dRow;
                    const nextCol = col + dCol;
                    if (isOpen(nextRow, nextCol, time)) {
                        next.add(`${nextCol},${nextRow}`);
                    }
                }
            }

            frontier = next;
        }

        return time;
    }

    private parseGrid(): { grid: string[][]; start: Point; end: Point } {
        const grid = this.input.map((line) => [...line]);
        const start: Point = { x: grid[0].indexOf('.'), y: 0 };
        const end: Point = { x: grid[grid.length - 1].indexOf('.'), y: grid.length - 1 };

        return { grid, start, end };
    }
}
