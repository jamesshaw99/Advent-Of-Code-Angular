import { day } from "../../helpers/day";

type StepResult = 'blocked' | 'terminated' | 'continued';

/**
 * Runs a single Duet program as a step-function coroutine so two instances can be
 * interleaved turn-by-turn: each call to `step()` executes exactly one instruction (or
 * reports that the program is blocked on an empty receive queue / has run off the end).
 */
class Program {
    registers = new Map<string, number>();
    pointer = 0;
    queue: number[] = [];
    sendCount = 0;
    lastSound: number | undefined;

    constructor(private readonly instructions: string[], id: number) {
        this.registers.set('p', id);
    }

    private resolve(operand: string): number {
        if (/^[a-z]$/.test(operand)) {
            return this.registers.get(operand) ?? 0;
        }
        return Number(operand);
    }

    step(otherQueue: number[]): StepResult {
        if (this.pointer < 0 || this.pointer >= this.instructions.length) return 'terminated';

        const [op, x, y] = this.instructions[this.pointer].split(' ');

        switch (op) {
            case 'snd':
                this.lastSound = this.resolve(x);
                otherQueue.push(this.resolve(x));
                this.sendCount++;
                break;
            case 'set':
                this.registers.set(x, this.resolve(y));
                break;
            case 'add':
                this.registers.set(x, this.resolve(x) + this.resolve(y));
                break;
            case 'mul':
                this.registers.set(x, this.resolve(x) * this.resolve(y));
                break;
            case 'mod':
                this.registers.set(x, this.resolve(x) % this.resolve(y));
                break;
            case 'rcv':
                if (this.queue.length === 0) return 'blocked';
                this.registers.set(x, this.queue.shift()!);
                break;
            case 'jgz':
                if (this.resolve(x) > 0) {
                    this.pointer += this.resolve(y);
                    return 'continued';
                }
                break;
        }

        this.pointer++;
        return 'continued';
    }
}

export class year2017day18 extends day {
    override title = "Duet";

    override part1(): string {
        const registers = new Map<string, number>();
        let pointer = 0;
        let lastSound = 0;

        const resolve = (operand: string): number => {
            if (/^[a-z]$/.test(operand)) return registers.get(operand) ?? 0;
            return Number(operand);
        };

        while (pointer >= 0 && pointer < this.input.length) {
            const [op, x, y] = this.input[pointer].split(' ');

            switch (op) {
                case 'snd':
                    lastSound = resolve(x);
                    break;
                case 'set':
                    registers.set(x, resolve(y));
                    break;
                case 'add':
                    registers.set(x, resolve(x) + resolve(y));
                    break;
                case 'mul':
                    registers.set(x, resolve(x) * resolve(y));
                    break;
                case 'mod':
                    registers.set(x, resolve(x) % resolve(y));
                    break;
                case 'rcv':
                    if (resolve(x) !== 0) return `Recovered frequency: ${lastSound}`;
                    break;
                case 'jgz':
                    if (resolve(x) > 0) {
                        pointer += resolve(y);
                        continue;
                    }
                    break;
            }

            pointer++;
        }

        return `Recovered frequency: ${lastSound}`;
    }

    override part2(): string {
        return `Values sent by program 1: ${this.runDuet(this.input)}`;
    }

    private runDuet(instructions: string[]): number {
        const program0 = new Program(instructions, 0);
        const program1 = new Program(instructions, 1);

        while (true) {
            const result0 = program0.step(program1.queue);
            const result1 = program1.step(program0.queue);

            if (result0 !== 'continued' && result1 !== 'continued') break;
        }

        return program1.sendCount;
    }
}
