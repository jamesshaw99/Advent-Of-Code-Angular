import { day } from "../../helpers/day";

type CellState = 'clean' | 'weakened' | 'infected' | 'flagged';

const DIRECTIONS: { row: number; col: number }[] = [
    { row: -1, col: 0 },
    { row: 0, col: 1 },
    { row: 1, col: 0 },
    { row: 0, col: -1 },
];

export class year2017day22 extends day {
    override title = "Sporifica Virus";

    override part1(): string {
        return `Infections caused after 10000 bursts: ${this.runBursts(this.input, 10000, false)}`;
    }

    override part2(): string {
        return `Infections caused after 10000000 bursts using the four-state protocol: ${this.runBursts(this.input, 10000000, true)}`;
    }

    runBursts(grid: string[], burstCount: number, fourState: boolean): number {
        const state = new Map<string, CellState>();
        for (let row = 0; row < grid.length; row++) {
            for (let col = 0; col < grid[row].length; col++) {
                if (grid[row][col] === '#') state.set(`${row},${col}`, 'infected');
            }
        }

        let row = Math.floor(grid.length / 2);
        let col = Math.floor(grid[0].length / 2);
        let direction = 0;
        let infections = 0;

        for (let burst = 0; burst < burstCount; burst++) {
            const key = `${row},${col}`;
            const current = state.get(key) ?? 'clean';

            if (fourState) {
                switch (current) {
                    case 'clean':
                        direction = (direction + 3) % 4;
                        state.set(key, 'weakened');
                        break;
                    case 'weakened':
                        state.set(key, 'infected');
                        infections++;
                        break;
                    case 'infected':
                        direction = (direction + 1) % 4;
                        state.set(key, 'flagged');
                        break;
                    case 'flagged':
                        direction = (direction + 2) % 4;
                        state.set(key, 'clean');
                        break;
                }
            } else {
                if (current === 'infected') {
                    direction = (direction + 1) % 4;
                    state.set(key, 'clean');
                } else {
                    direction = (direction + 3) % 4;
                    state.set(key, 'infected');
                    infections++;
                }
            }

            row += DIRECTIONS[direction].row;
            col += DIRECTIONS[direction].col;
        }

        return infections;
    }
}
