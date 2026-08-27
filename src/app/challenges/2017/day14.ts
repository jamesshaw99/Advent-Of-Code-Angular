import { day } from "../../helpers/day";
import { fullKnotHash } from "../../helpers/knotHash";

export class year2017day14 extends day {
    override title = "Disk Defragmentation";

    override part1(): string {
        const grid = this.buildGrid();
        const usedSquares = grid.reduce((sum, row) => sum + this.countOnes(row), 0);
        return `Number of used squares: ${usedSquares}`;
    }

    override part2(): string {
        const grid = this.buildGrid();
        return `Number of distinct connected regions: ${this.countRegions(grid)}`;
    }

    /**
     * Converts a knot-hash key into the 128x128 grid of used squares by hashing
     * `${key}-${row}` for every row and expanding each hex character of the resulting
     * hash into its 4-bit binary representation to form a 128-character row.
     */
    private buildGrid(): string[] {
        const key = this.input[0];
        const grid: string[] = [];

        for (let row = 0; row < 128; row++) {
            const hash = fullKnotHash(`${key}-${row}`);
            const bits = Array.from(hash)
                .map(hexChar => parseInt(hexChar, 16).toString(2).padStart(4, '0'))
                .join('');
            grid.push(bits);
        }

        return grid;
    }

    private countOnes(row: string): number {
        return Array.from(row).filter(bit => bit === '1').length;
    }

    private countRegions(grid: string[]): number {
        const visited: boolean[][] = grid.map(row => Array.from(row).map(() => false));
        let regions = 0;

        for (let row = 0; row < grid.length; row++) {
            for (let col = 0; col < grid[row].length; col++) {
                if (grid[row][col] === '1' && !visited[row][col]) {
                    this.floodFill(grid, visited, row, col);
                    regions++;
                }
            }
        }

        return regions;
    }

    private floodFill(grid: string[], visited: boolean[][], startRow: number, startCol: number): void {
        const stack: [number, number][] = [[startRow, startCol]];
        visited[startRow][startCol] = true;

        while (stack.length > 0) {
            const [row, col] = stack.pop()!;
            const neighbors: [number, number][] = [
                [row - 1, col],
                [row + 1, col],
                [row, col - 1],
                [row, col + 1],
            ];

            for (const [neighborRow, neighborCol] of neighbors) {
                if (
                    neighborRow >= 0 &&
                    neighborRow < grid.length &&
                    neighborCol >= 0 &&
                    neighborCol < grid[neighborRow].length &&
                    grid[neighborRow][neighborCol] === '1' &&
                    !visited[neighborRow][neighborCol]
                ) {
                    visited[neighborRow][neighborCol] = true;
                    stack.push([neighborRow, neighborCol]);
                }
            }
        }
    }
}
