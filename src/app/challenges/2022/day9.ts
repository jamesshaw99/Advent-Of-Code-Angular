import { day } from "../../helpers/day";

interface Knot {
    x: number;
    y: number;
}

const DELTAS: Record<string, [number, number]> = {
    R: [1, 0],
    L: [-1, 0],
    U: [0, 1],
    D: [0, -1],
};

export class year2022day9 extends day {
  override title = "Rope Bridge";
    override part1(): string {
        return `Tail visited positions: ${this.simulate(2)}`;
    }

    override part2(): string {
        return `Tail visited positions: ${this.simulate(10)}`;
    }

    private simulate(knotCount: number): number {
        const knots: Knot[] = Array.from({ length: knotCount }, () => ({ x: 0, y: 0 }));
        const visited = new Set<string>([`${knots[knotCount - 1].x},${knots[knotCount - 1].y}`]);

        for (const line of this.input) {
            const [direction, stepsStr] = line.split(' ');
            const [dx, dy] = DELTAS[direction];
            const steps = parseInt(stepsStr);

            for (let i = 0; i < steps; i++) {
                knots[0].x += dx;
                knots[0].y += dy;

                for (let k = 1; k < knots.length; k++) {
                    this.follow(knots[k - 1], knots[k]);
                }

                visited.add(`${knots[knotCount - 1].x},${knots[knotCount - 1].y}`);
            }
        }

        return visited.size;
    }

    private follow(leader: Knot, follower: Knot): void {
        const dx = leader.x - follower.x;
        const dy = leader.y - follower.y;

        if (Math.abs(dx) <= 1 && Math.abs(dy) <= 1) {
            return;
        }

        follower.x += Math.sign(dx);
        follower.y += Math.sign(dy);
    }
}
