import { day } from "../../helpers/day";

type Job = { value: number } | { left: string; operator: string; right: string };

export class year2022day21 extends day {
  override title = "Monkey Math";
    override part1(): string {
        const monkeys = this.parseMonkeys();
        return `Root yells: ${this.evaluate(monkeys, 'root')}`;
    }

    override part2(): string {
        const monkeys = this.parseMonkeys();
        const root = monkeys.get('root')!;
        if (!('left' in root)) {
            throw new Error('root is not an operation');
        }

        const knownSide = this.dependsOnHumn(monkeys, root.left) ? root.right : root.left;
        const humnSide = this.dependsOnHumn(monkeys, root.left) ? root.left : root.right;
        const target = this.evaluate(monkeys, knownSide);

        return `Value humn must yell: ${this.solveFor(monkeys, humnSide, target)}`;
    }

    private evaluate(monkeys: Map<string, Job>, name: string): number {
        const job = monkeys.get(name)!;
        if ('value' in job) {
            return job.value;
        }

        const left = this.evaluate(monkeys, job.left);
        const right = this.evaluate(monkeys, job.right);

        switch (job.operator) {
            case '+': return left + right;
            case '-': return left - right;
            case '*': return left * right;
            case '/': return left / right;
            default: throw new Error(`Unknown operator: ${job.operator}`);
        }
    }

    private dependsOnHumn(monkeys: Map<string, Job>, name: string): boolean {
        if (name === 'humn') {
            return true;
        }

        const job = monkeys.get(name)!;
        if ('value' in job) {
            return false;
        }

        return this.dependsOnHumn(monkeys, job.left) || this.dependsOnHumn(monkeys, job.right);
    }

    private solveFor(monkeys: Map<string, Job>, name: string, target: number): number {
        if (name === 'humn') {
            return target;
        }

        const job = monkeys.get(name)!;
        if ('value' in job) {
            throw new Error('Cannot solve a constant monkey');
        }

        const leftHasHumn = this.dependsOnHumn(monkeys, job.left);
        const knownValue = this.evaluate(monkeys, leftHasHumn ? job.right : job.left);

        if (leftHasHumn) {
            const nextTarget = this.invert(job.operator, target, knownValue, true);
            return this.solveFor(monkeys, job.left, nextTarget);
        }

        const nextTarget = this.invert(job.operator, target, knownValue, false);
        return this.solveFor(monkeys, job.right, nextTarget);
    }

    private invert(operator: string, target: number, known: number, knownIsRight: boolean): number {
        switch (operator) {
            case '+': return target - known;
            case '-': return knownIsRight ? target + known : known - target;
            case '*': return target / known;
            case '/': return knownIsRight ? target * known : known / target;
            default: throw new Error(`Unknown operator: ${operator}`);
        }
    }

    private parseMonkeys(): Map<string, Job> {
        const monkeys = new Map<string, Job>();

        for (const line of this.input) {
            const [name, expression] = line.split(': ');
            const parts = expression.split(' ');

            if (parts.length === 1) {
                monkeys.set(name, { value: Number(parts[0]) });
            } else {
                const [left, operator, right] = parts;
                monkeys.set(name, { left, operator, right });
            }
        }

        return monkeys;
    }
}
