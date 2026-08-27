import { day } from "../../helpers/day";

interface Brick {
    x1: number; y1: number; z1: number;
    x2: number; y2: number; z2: number;
}

export class year2023day22 extends day {
  override title = "Sand Slabs";
    override part1(): string {
        const { supports, supportedBy } = this.settleBricks();

        const safeCount = supports.filter(supported =>
            [...supported].every(above => supportedBy[above].size > 1)
        ).length;

        return `Safe to disintegrate: ${safeCount}`;
    }

    override part2(): string {
        const { supports, supportedBy } = this.settleBricks();

        let total = 0;
        for (let brick = 0; brick < supports.length; brick++) {
            const fallen = new Set<number>([brick]);
            const queue = [brick];

            while (queue.length > 0) {
                const current = queue.shift()!;
                for (const above of supports[current]) {
                    if (fallen.has(above)) continue;
                    const stillSupported = [...supportedBy[above]].some(supporter => !fallen.has(supporter));
                    if (!stillSupported) {
                        fallen.add(above);
                        queue.push(above);
                    }
                }
            }

            total += fallen.size - 1;
        }

        return `Total bricks that would fall: ${total}`;
    }

    /**
     * Drops every brick straight down (in ascending z order) until it rests on the ground or on
     * another already-settled brick with overlapping x/y footprint, then derives the support
     * relationships between the settled bricks.
     * @returns for each brick index, the set of bricks it directly supports (`supports`) and the
     * set of bricks directly supporting it (`supportedBy`)
     */
    private settleBricks(): { supports: Set<number>[]; supportedBy: Set<number>[] } {
        const bricks = this.parseBricks().sort((a, b) => a.z1 - b.z1);
        const supports: Set<number>[] = bricks.map(() => new Set());
        const supportedBy: Set<number>[] = bricks.map(() => new Set());

        for (let i = 0; i < bricks.length; i++) {
            const brick = bricks[i];
            let restZ = 1;
            const resters: number[] = [];

            for (let j = 0; j < i; j++) {
                const other = bricks[j];
                if (!this.overlapsXY(brick, other)) continue;
                if (other.z2 + 1 > restZ) {
                    restZ = other.z2 + 1;
                    resters.length = 0;
                    resters.push(j);
                } else if (other.z2 + 1 === restZ) {
                    resters.push(j);
                }
            }

            const height = brick.z2 - brick.z1;
            brick.z1 = restZ;
            brick.z2 = restZ + height;

            for (const supporter of resters) {
                supports[supporter].add(i);
                supportedBy[i].add(supporter);
            }
        }

        return { supports, supportedBy };
    }

    private overlapsXY(a: Brick, b: Brick): boolean {
        return a.x1 <= b.x2 && b.x1 <= a.x2 && a.y1 <= b.y2 && b.y1 <= a.y2;
    }

    private parseBricks(): Brick[] {
        return this.input.map(line => {
            const [start, end] = line.split('~');
            const [x1, y1, z1] = start.split(',').map(Number);
            const [x2, y2, z2] = end.split(',').map(Number);
            return {
                x1: Math.min(x1, x2), y1: Math.min(y1, y2), z1: Math.min(z1, z2),
                x2: Math.max(x1, x2), y2: Math.max(y1, y2), z2: Math.max(z1, z2),
            };
        });
    }
}
