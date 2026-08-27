import { day } from "../../helpers/day";

export class year2017day17 extends day {
    override title = "Spinlock";

    override part1(): string {
        const step = Number(this.input[0]);
        return `Value immediately after 2017: ${this.valueAfterTarget(step, 2017, 2017)}`;
    }

    override part2(): string {
        const step = Number(this.input[0]);
        return `Value immediately after 0: ${this.valueAfterZero(step, 50_000_000)}`;
    }

    valueAfterTarget(step: number, iterations: number, target: number): number {
        const buffer = [0];
        let pos = 0;

        for (let value = 1; value <= iterations; value++) {
            pos = ((pos + step) % buffer.length) + 1;
            buffer.splice(pos, 0, value);
        }

        const targetIndex = buffer.indexOf(target);
        return buffer[(targetIndex + 1) % buffer.length];
    }

    valueAfterZero(step: number, iterations: number): number {
        let pos = 0;
        let result = 0;

        for (let i = 1; i <= iterations; i++) {
            pos = (pos + step) % i + 1;
            if (pos === 1) result = i;
        }

        return result;
    }
}
