import { day } from "../../helpers/day";
import { Line } from "../../helpers/line";

const SOURCE = { x: 500, y: 0 };

export class year2022day14 extends day {
  override title = "Regolith Reservoir";
    override part1(): string {
        const blocked = this.buildRockSet();
        const abyss = this.maxY(blocked);

        let count = 0;
        while (this.dropSand(blocked, abyss)) {
            count++;
        }

        return `Grains of sand at rest: ${count}`;
    }

    override part2(): string {
        const blocked = this.buildRockSet();
        const floorY = this.maxY(blocked) + 2;

        for (let x = SOURCE.x - floorY; x <= SOURCE.x + floorY; x++) {
            blocked.add(`${x},${floorY}`);
        }

        let count = 0;
        while (!blocked.has(`${SOURCE.x},${SOURCE.y}`)) {
            this.dropSand(blocked, floorY);
            count++;
        }

        return `Grains of sand at rest: ${count}`;
    }

    /**
     * Simulates a single grain of sand falling from the source, preferring straight down,
     * then down-left, then down-right, until it rests against something solid. Stops early
     * (without resting) once it falls past `abyss`, the deepest blocked row, since it would
     * otherwise fall forever.
     * @param blocked Occupied cell keys (`"x,y"`), mutated in place when the grain comes to rest.
     * @param abyss Row beyond which nothing is blocked, so a falling grain never returns.
     * @returns Whether the grain came to rest (`false` means it fell into the abyss).
     */
    private dropSand(blocked: Set<string>, abyss: number): boolean {
        let x = SOURCE.x;
        let y = SOURCE.y;

        while (y <= abyss) {
            if (!blocked.has(`${x},${y + 1}`)) {
                y++;
            } else if (!blocked.has(`${x - 1},${y + 1}`)) {
                x--;
                y++;
            } else if (!blocked.has(`${x + 1},${y + 1}`)) {
                x++;
                y++;
            } else {
                blocked.add(`${x},${y}`);
                return true;
            }
        }

        return false;
    }

    private maxY(blocked: Set<string>): number {
        return Array.from(blocked)
            .map((key) => Number(key.split(',')[1]))
            .reduce((max, y) => Math.max(max, y), 0);
    }

    private buildRockSet(): Set<string> {
        const blocked = new Set<string>();

        for (const line of this.input) {
            const points = line.split(' -> ');
            for (let i = 0; i < points.length - 1; i++) {
                const segment = new Line([points[i], points[i + 1]]);
                for (const point of segment.getAllPoints()) {
                    blocked.add(`${point.x},${point.y}`);
                }
            }
        }

        return blocked;
    }
}
