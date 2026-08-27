import { day } from "../../helpers/day";

export class year2017day23 extends day {
    override title = "Coprocessor Conflagration";

    override part1(): string {
        return `Number of mul instructions invoked: ${this.countMulInvocations(this.input)}`;
    }

    /**
     * The real day23 puzzle's part2 semantics require register `a` to start at 1, which
     * (per every known real AoC 2017 day23 input's structure) sends the program down a
     * completely different code path: a straight-line setup that computes range bounds,
     * followed by a tight loop that brute-force counts non-primes in that range one at a
     * time by trial division - far too slow to literally simulate to completion.
     *
     * Rather than simulate the loop, this runs the SAME interpreter from the top with a=1,
     * but stops the instant it is about to execute the first backward jump (the loop's entry
     * point), since everything before that is cheap straight-line setup code. At that point,
     * per the well-documented structure of every known real AoC 2017 day23 input, the two
     * largest positive register values (other than the fixed a=1) are the loop's range start
     * and end. This is a heuristic reliant on that documented input shape, not a general
     * solution, and it cannot be verified against an official sample since AoC provides none
     * for day23.
     */
    override part2(): string {
        const [start, end] = this.extractRangeBounds(this.input);
        return `Number of non-primes in the extracted range: ${this.countNonPrimesInRange(start, end, 17)}`;
    }

    private resolve(registers: Map<string, number>, operand: string): number {
        if (/^[a-z]$/.test(operand)) return registers.get(operand) ?? 0;
        return Number(operand);
    }

    private countMulInvocations(instructions: string[]): number {
        const registers = new Map<string, number>();
        let pointer = 0;
        let mulCount = 0;

        while (pointer >= 0 && pointer < instructions.length) {
            const [op, x, y] = instructions[pointer].split(' ');

            switch (op) {
                case 'set':
                    registers.set(x, this.resolve(registers, y));
                    break;
                case 'sub':
                    registers.set(x, this.resolve(registers, x) - this.resolve(registers, y));
                    break;
                case 'mul':
                    registers.set(x, this.resolve(registers, x) * this.resolve(registers, y));
                    mulCount++;
                    break;
                case 'jnz':
                    if (this.resolve(registers, x) !== 0) {
                        pointer += this.resolve(registers, y);
                        continue;
                    }
                    break;
            }

            pointer++;
        }

        return mulCount;
    }

    private extractRangeBounds(instructions: string[]): [number, number] {
        const registers = new Map<string, number>();
        registers.set('a', 1);
        let pointer = 0;

        while (pointer >= 0 && pointer < instructions.length) {
            const [op, x, y] = instructions[pointer].split(' ');

            if (op === 'jnz') {
                const offset = this.resolve(registers, y);
                if (offset < 0) break;
            }

            switch (op) {
                case 'set':
                    registers.set(x, this.resolve(registers, y));
                    break;
                case 'sub':
                    registers.set(x, this.resolve(registers, x) - this.resolve(registers, y));
                    break;
                case 'mul':
                    registers.set(x, this.resolve(registers, x) * this.resolve(registers, y));
                    break;
                case 'jnz':
                    if (this.resolve(registers, x) !== 0) {
                        pointer += this.resolve(registers, y);
                        continue;
                    }
                    break;
            }

            pointer++;
        }

        const values = Array.from(registers.entries())
            .filter(([name]) => name !== 'a')
            .map(([, value]) => value)
            .filter(value => value > 0)
            .sort((a, b) => b - a);

        return [values[1], values[0]];
    }

    countNonPrimesInRange(start: number, end: number, step: number): number {
        let count = 0;
        for (let n = start; n <= end; n += step) {
            if (!this.isPrime(n)) count++;
        }
        return count;
    }

    private isPrime(n: number): boolean {
        if (n <= 1) return false;
        for (let i = 2; i * i <= n; i++) {
            if (n % i === 0) return false;
        }
        return true;
    }
}
