import { day } from "../../helpers/day";
import { Point } from "../../models/point";

const ALL_NEIGHBORS: Point[] = [
    { x: -1, y: -1 }, { x: 0, y: -1 }, { x: 1, y: -1 },
    { x: -1, y: 0 }, { x: 1, y: 0 },
    { x: -1, y: 1 }, { x: 0, y: 1 }, { x: 1, y: 1 },
];

const PROPOSALS: { check: Point[]; move: Point }[] = [
    { check: [{ x: -1, y: -1 }, { x: 0, y: -1 }, { x: 1, y: -1 }], move: { x: 0, y: -1 } },
    { check: [{ x: -1, y: 1 }, { x: 0, y: 1 }, { x: 1, y: 1 }], move: { x: 0, y: 1 } },
    { check: [{ x: -1, y: -1 }, { x: -1, y: 0 }, { x: -1, y: 1 }], move: { x: -1, y: 0 } },
    { check: [{ x: 1, y: -1 }, { x: 1, y: 0 }, { x: 1, y: 1 }], move: { x: 1, y: 0 } },
];

export class year2022day23 extends day {
  override title = "Unstable Diffusion";
    override part1(): string {
        let elves = this.parseElves();
        for (let round = 0; round < 10; round++) {
            elves = this.step(elves, round).elves;
        }

        const xs = elves.map((elf) => elf.x);
        const ys = elves.map((elf) => elf.y);
        const area = (Math.max(...xs) - Math.min(...xs) + 1) * (Math.max(...ys) - Math.min(...ys) + 1);

        return `Empty ground tiles: ${area - elves.length}`;
    }

    override part2(): string {
        let elves = this.parseElves();
        let round = 0;

        while (true) {
            const result = this.step(elves, round);
            round++;
            if (!result.moved) {
                return `First round with no movement: ${round}`;
            }
            elves = result.elves;
        }
    }

    private step(elves: Point[], round: number): { elves: Point[]; moved: boolean } {
        const occupied = new Set(elves.map((elf) => this.key(elf)));
        const proposals = new Map<string, Point[]>();

        for (const elf of elves) {
            const hasNeighbor = ALL_NEIGHBORS.some((delta) => occupied.has(this.key(this.add(elf, delta))));
            if (!hasNeighbor) {
                continue;
            }

            for (let i = 0; i < 4; i++) {
                const proposal = PROPOSALS[(round + i) % 4];
                const clear = proposal.check.every((delta) => !occupied.has(this.key(this.add(elf, delta))));
                if (clear) {
                    const target = this.add(elf, proposal.move);
                    const targetKey = this.key(target);
                    proposals.set(targetKey, [...(proposals.get(targetKey) ?? []), elf]);
                    break;
                }
            }
        }

        let moved = false;
        const nextElves = elves.map((elf) => {
            const hasNeighbor = ALL_NEIGHBORS.some((delta) => occupied.has(this.key(this.add(elf, delta))));
            if (!hasNeighbor) {
                return elf;
            }

            for (let i = 0; i < 4; i++) {
                const proposal = PROPOSALS[(round + i) % 4];
                const clear = proposal.check.every((delta) => !occupied.has(this.key(this.add(elf, delta))));
                if (clear) {
                    const target = this.add(elf, proposal.move);
                    if ((proposals.get(this.key(target)) ?? []).length === 1) {
                        moved = true;
                        return target;
                    }
                    return elf;
                }
            }

            return elf;
        });

        return { elves: nextElves, moved };
    }

    private add(a: Point, b: Point): Point {
        return { x: a.x + b.x, y: a.y + b.y };
    }

    private key(p: Point): string {
        return `${p.x},${p.y}`;
    }

    private parseElves(): Point[] {
        const elves: Point[] = [];
        this.input.forEach((line, y) => {
            [...line].forEach((char, x) => {
                if (char === '#') {
                    elves.push({ x, y });
                }
            });
        });
        return elves;
    }
}
