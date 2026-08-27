import { day } from "../../helpers/day";

type RockShape = readonly (readonly [number, number])[];

const ROCK_SHAPES: readonly RockShape[] = [
    [[0, 0], [1, 0], [2, 0], [3, 0]],
    [[1, 0], [0, 1], [1, 1], [2, 1], [1, 2]],
    [[0, 0], [1, 0], [2, 0], [2, 1], [2, 2]],
    [[0, 0], [0, 1], [0, 2], [0, 3]],
    [[0, 0], [1, 0], [0, 1], [1, 1]],
];

const CHAMBER_WIDTH = 7;
const SURFACE_DEPTH = 40;

export class year2022day17 extends day {
  override title = "Pyroclastic Flow";
    override part1(): string {
        return `Tower height: ${this.simulate(2022)}`;
    }

    override part2(): string {
        return `Tower height: ${this.simulate(1000000000000)}`;
    }

    /**
     * Simulates falling rocks piling up in the chamber, using cycle detection to extrapolate
     * the final height for very large rock counts without simulating every single rock. A
     * state (rock shape index, jet index, and a snapshot of the settled surface) that repeats
     * means the tower will keep growing by the same height every same number of rocks from then
     * on, so the remaining rocks can be skipped in bulk once a cycle is confirmed.
     * @param totalRocks Number of rocks to drop.
     * @returns The tower's height after `totalRocks` rocks have come to rest.
     */
    private simulate(totalRocks: number): number {
        const jets = this.input[0];
        const occupied = new Set<string>();
        let top = 0;
        let jetIndex = 0;
        const seen = new Map<string, { rockCount: number; top: number }>();
        let heightAddedByCycles = 0;
        let rockCount = 0;

        while (rockCount < totalRocks) {
            const shapeIndex = rockCount % ROCK_SHAPES.length;
            const shape = ROCK_SHAPES[shapeIndex];

            let position: [number, number] = [2, top + 4];

            while (true) {
                const jet = jets[jetIndex % jets.length];
                jetIndex++;
                const pushed: [number, number] = [position[0] + (jet === '>' ? 1 : -1), position[1]];
                if (this.fits(shape, pushed, occupied)) {
                    position = pushed;
                }

                const dropped: [number, number] = [position[0], position[1] - 1];
                if (this.fits(shape, dropped, occupied)) {
                    position = dropped;
                } else {
                    break;
                }
            }

            for (const [dx, dy] of shape) {
                const x = position[0] + dx;
                const y = position[1] + dy;
                occupied.add(`${x},${y}`);
                top = Math.max(top, y);
            }

            rockCount++;

            if (heightAddedByCycles === 0) {
                const key = `${shapeIndex},${jetIndex % jets.length},${this.surfaceProfile(occupied, top)}`;
                const previous = seen.get(key);

                if (previous) {
                    const cycleLength = rockCount - previous.rockCount;
                    const cycleHeight = top - previous.top;
                    const remainingRocks = totalRocks - rockCount;
                    const cyclesToSkip = Math.floor(remainingRocks / cycleLength);

                    heightAddedByCycles = cyclesToSkip * cycleHeight;
                    rockCount += cyclesToSkip * cycleLength;
                } else {
                    seen.set(key, { rockCount, top });
                }
            }
        }

        return top + heightAddedByCycles;
    }

    private surfaceProfile(occupied: Set<string>, top: number): string {
        const columns: number[] = [];
        for (let x = 0; x < CHAMBER_WIDTH; x++) {
            let depth = 0;
            while (depth < SURFACE_DEPTH && !occupied.has(`${x},${top - depth}`) && top - depth > 0) {
                depth++;
            }
            columns.push(depth);
        }
        return columns.join(',');
    }

    private fits(shape: RockShape, position: [number, number], occupied: Set<string>): boolean {
        return shape.every(([dx, dy]) => {
            const x = position[0] + dx;
            const y = position[1] + dy;
            return x >= 0 && x < CHAMBER_WIDTH && y >= 1 && !occupied.has(`${x},${y}`);
        });
    }
}
