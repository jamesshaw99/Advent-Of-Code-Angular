import { day } from "../../helpers/day";
import { bfs } from "../../helpers/graphSearch";
import { gridNeighbors } from "../../helpers/grid";
import { Point } from "../../models/point";

export class year2022day12 extends day {
  override title = "Hill Climbing Algorithm";
    override part1(): string {
        const { grid, start, end } = this.parseGrid();
        const result = bfs(
            start,
            (cell) => `${cell.x},${cell.y}`,
            (cell) => this.neighbors(grid, cell, (from, to) => to <= from + 1),
            (cell) => cell.x === end.x && cell.y === end.y
        );

        const distance = result.get(`${end.x},${end.y}`)!.distance;
        return `Fewest steps to signal: ${distance}`;
    }

    override part2(): string {
        const { grid, end } = this.parseGrid();
        const result = bfs(
            end,
            (cell) => `${cell.x},${cell.y}`,
            (cell) => this.neighbors(grid, cell, (from, to) => from <= to + 1)
        );

        const distances = Array.from(result.values())
            .filter(({ node }) => grid[node.y][node.x] === 0)
            .map(({ distance }) => distance);

        return `Fewest steps from any lowest point: ${Math.min(...distances)}`;
    }

    private neighbors(grid: number[][], cell: Point, canStep: (from: number, to: number) => boolean): Point[] {
        const rows = grid.length;
        const cols = grid[0].length;

        return gridNeighbors(cell.y, cell.x, rows, cols)
            .filter(([row, col]) => canStep(grid[cell.y][cell.x], grid[row][col]))
            .map(([row, col]) => ({ x: col, y: row }));
    }

    private parseGrid(): { grid: number[][]; start: Point; end: Point } {
        let start: Point = { x: 0, y: 0 };
        let end: Point = { x: 0, y: 0 };

        const grid = this.input.map((line, row) =>
            [...line].map((char, col) => {
                if (char === 'S') {
                    start = { x: col, y: row };
                    return 0;
                }
                if (char === 'E') {
                    end = { x: col, y: row };
                    return 25;
                }
                return char.charCodeAt(0) - 'a'.charCodeAt(0);
            })
        );

        return { grid, start, end };
    }
}
