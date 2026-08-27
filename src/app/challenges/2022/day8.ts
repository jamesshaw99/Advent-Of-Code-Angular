import { day } from "../../helpers/day";
import { parseDigitGrid } from "../../helpers/grid";

export class year2022day8 extends day {
  override title = "Treetop Tree House";
    override part1(): string {
        const grid = parseDigitGrid(this.input);
        let visibleCount = 0;

        for (let row = 0; row < grid.length; row++) {
            for (let col = 0; col < grid[row].length; col++) {
                if (this.isVisible(grid, row, col)) {
                    visibleCount++;
                }
            }
        }

        return `Visible trees: ${visibleCount}`;
    }

    override part2(): string {
        const grid = parseDigitGrid(this.input);
        let bestScore = 0;

        for (let row = 0; row < grid.length; row++) {
            for (let col = 0; col < grid[row].length; col++) {
                bestScore = Math.max(bestScore, this.scenicScore(grid, row, col));
            }
        }

        return `Highest scenic score: ${bestScore}`;
    }

    private isVisible(grid: number[][], row: number, col: number): boolean {
        const height = grid[row][col];
        const rays = this.rays(grid, row, col);

        return rays.some((ray) => ray.every((treeHeight) => treeHeight < height));
    }

    private scenicScore(grid: number[][], row: number, col: number): number {
        const height = grid[row][col];
        const rays = this.rays(grid, row, col);

        return rays.reduce((score, ray) => {
            let viewingDistance = 0;
            for (const treeHeight of ray) {
                viewingDistance++;
                if (treeHeight >= height) {
                    break;
                }
            }
            return score * viewingDistance;
        }, 1);
    }

    private rays(grid: number[][], row: number, col: number): number[][] {
        const up = grid.slice(0, row).map((r) => r[col]).reverse();
        const down = grid.slice(row + 1).map((r) => r[col]);
        const left = grid[row].slice(0, col).reverse();
        const right = grid[row].slice(col + 1);

        return [up, down, left, right];
    }
}
