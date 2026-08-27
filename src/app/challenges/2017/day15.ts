import { day } from "../../helpers/day";

const FACTOR_A = 16807;
const FACTOR_B = 48271;
const DIVISOR = 2147483647;
const MASK = 0xffff;

export class year2017day15 extends day {
    override title = "Dueling Generators";

    override part1(): string {
        const { seedA, seedB } = this.parseSeeds();
        return `Number of matching low-16-bit pairs: ${this.countMatches(seedA, seedB, 40_000_000, false)}`;
    }

    override part2(): string {
        const { seedA, seedB } = this.parseSeeds();
        return `Number of matching low-16-bit pairs with picky generators: ${this.countMatches(seedA, seedB, 5_000_000, true)}`;
    }

    countMatches(seedA: number, seedB: number, iterations: number, part2Mode: boolean): number {
        let valueA = seedA;
        let valueB = seedB;
        let matches = 0;

        for (let i = 0; i < iterations; i++) {
            valueA = this.nextValue(valueA, FACTOR_A, part2Mode ? 4 : 1);
            valueB = this.nextValue(valueB, FACTOR_B, part2Mode ? 8 : 1);

            if ((valueA & MASK) === (valueB & MASK)) matches++;
        }

        return matches;
    }

    private nextValue(previous: number, factor: number, multipleOf: number): number {
        let value = previous;
        do {
            value = (value * factor) % DIVISOR;
        } while (value % multipleOf !== 0);
        return value;
    }

    private parseSeeds(): { seedA: number; seedB: number } {
        const [lineA, lineB] = this.input.filter(line => line.trim().length > 0);
        const seedA = Number(/\d+/.exec(lineA)![0]);
        const seedB = Number(/\d+/.exec(lineB)![0]);
        return { seedA, seedB };
    }
}
