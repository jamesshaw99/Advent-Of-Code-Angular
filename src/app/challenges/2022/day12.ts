import { day } from "../../helpers/day";
import { bfs } from "../../helpers/graphSearch";
import { gridNeighbors } from "../../helpers/grid";

interface Cell {
    row: number;
    col: number;
}

export class year2022day12 extends day {
    override part1(): string {
        const { grid, start, end } = this.parseGrid();
        const result = bfs(
            start,
            (cell) => `${cell.row},${cell.col}`,
            (cell) => this.neighbors(grid, cell, (from, to) => to <= from + 1),
            (cell) => cell.row === end.row && cell.col === end.col
        );

        const distance = result.get(`${end.row},${end.col}`)!.distance;
        return `Fewest steps to signal: ${distance}`;
    }

    override part2(): string {
        const { grid, end } = this.parseGrid();
        const result = bfs(
            end,
            (cell) => `${cell.row},${cell.col}`,
            (cell) => this.neighbors(grid, cell, (from, to) => from <= to + 1)
        );

        const distances = Array.from(result.values())
            .filter(({ node }) => grid[node.row][node.col] === 0)
            .map(({ distance }) => distance);

        return `Fewest steps from any lowest point: ${Math.min(...distances)}`;
    }

    private neighbors(grid: number[][], cell: Cell, canStep: (from: number, to: number) => boolean): Cell[] {
        const rows = grid.length;
        const cols = grid[0].length;

        return gridNeighbors(cell.row, cell.col, rows, cols)
            .filter(([row, col]) => canStep(grid[cell.row][cell.col], grid[row][col]))
            .map(([row, col]) => ({ row, col }));
    }

    private parseGrid(): { grid: number[][]; start: Cell; end: Cell } {
        let start: Cell = { row: 0, col: 0 };
        let end: Cell = { row: 0, col: 0 };

        const grid = this.input.map((line, row) =>
            [...line].map((char, col) => {
                if (char === 'S') {
                    start = { row, col };
                    return 0;
                }
                if (char === 'E') {
                    end = { row, col };
                    return 25;
                }
                return char.charCodeAt(0) - 'a'.charCodeAt(0);
            })
        );

        return { grid, start, end };
    }
}
