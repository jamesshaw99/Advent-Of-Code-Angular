import { day } from "../../helpers/day";

export class year2023day14 extends day {
  override title = "Parabolic Reflector Dish";
    override part1(): string {
        const grid = this.parseGrid();
        this.tiltNorth(grid);
        return `Total load: ${this.calculateLoad(grid)}`;
    }

    override part2(): string {
        const grid = this.parseGrid();
        const target = 1000000000;
        const seen = new Map<string, number>();

        for (let cycle = 0; cycle < target; cycle++) {
            const key = this.gridKey(grid);
            const seenAt = seen.get(key);
            if (seenAt !== undefined) {
                const cycleLength = cycle - seenAt;
                const remaining = (target - cycle) % cycleLength;
                for (let i = 0; i < remaining; i++) {
                    this.spinCycle(grid);
                }
                return `Total load: ${this.calculateLoad(grid)}`;
            }
            seen.set(key, cycle);
            this.spinCycle(grid);
        }

        return `Total load: ${this.calculateLoad(grid)}`;
    }

    private spinCycle(grid: string[][]): void {
        this.tiltNorth(grid);
        this.tiltWest(grid);
        this.tiltSouth(grid);
        this.tiltEast(grid);
    }

    private tiltNorth(grid: string[][]): void {
        for (let col = 0; col < grid[0].length; col++) {
            let nextFreeRow = 0;
            for (let row = 0; row < grid.length; row++) {
                if (grid[row][col] === '#') {
                    nextFreeRow = row + 1;
                } else if (grid[row][col] === 'O') {
                    grid[row][col] = '.';
                    grid[nextFreeRow][col] = 'O';
                    nextFreeRow++;
                }
            }
        }
    }

    private tiltSouth(grid: string[][]): void {
        for (let col = 0; col < grid[0].length; col++) {
            let nextFreeRow = grid.length - 1;
            for (let row = grid.length - 1; row >= 0; row--) {
                if (grid[row][col] === '#') {
                    nextFreeRow = row - 1;
                } else if (grid[row][col] === 'O') {
                    grid[row][col] = '.';
                    grid[nextFreeRow][col] = 'O';
                    nextFreeRow--;
                }
            }
        }
    }

    private tiltWest(grid: string[][]): void {
        for (const row of grid) {
            let nextFreeCol = 0;
            for (let col = 0; col < row.length; col++) {
                if (row[col] === '#') {
                    nextFreeCol = col + 1;
                } else if (row[col] === 'O') {
                    row[col] = '.';
                    row[nextFreeCol] = 'O';
                    nextFreeCol++;
                }
            }
        }
    }

    private tiltEast(grid: string[][]): void {
        for (const row of grid) {
            let nextFreeCol = row.length - 1;
            for (let col = row.length - 1; col >= 0; col--) {
                if (row[col] === '#') {
                    nextFreeCol = col - 1;
                } else if (row[col] === 'O') {
                    row[col] = '.';
                    row[nextFreeCol] = 'O';
                    nextFreeCol--;
                }
            }
        }
    }

    private calculateLoad(grid: string[][]): number {
        let load = 0;
        for (let row = 0; row < grid.length; row++) {
            const rocksInRow = grid[row].filter(cell => cell === 'O').length;
            load += rocksInRow * (grid.length - row);
        }
        return load;
    }

    private gridKey(grid: string[][]): string {
        return grid.map(row => row.join('')).join('\n');
    }

    private parseGrid(): string[][] {
        return this.input.map(line => line.split(''));
    }
}
