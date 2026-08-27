import { day } from "../../helpers/day";

interface StateRule {
    write: 0 | 1;
    move: 1 | -1;
    next: string;
}

interface StateBlueprint {
    startState: string;
    steps: number;
    states: Map<string, { 0: StateRule; 1: StateRule }>;
}

export class year2017day25 extends day {
    override title = "The Halting Problem";

    override part1(): string {
        const blueprint = this.parseBlueprint(this.input);
        return `Diagnostic checksum: ${this.runTuringMachine(blueprint)}`;
    }

    override part2(): string {
        return 'I Won';
    }

    private runTuringMachine(blueprint: StateBlueprint): number {
        const tape = new Map<number, 0 | 1>();
        let cursor = 0;
        let state = blueprint.startState;

        for (let step = 0; step < blueprint.steps; step++) {
            const value = tape.get(cursor) ?? 0;
            const rule = blueprint.states.get(state)![value];

            tape.set(cursor, rule.write);
            cursor += rule.move;
            state = rule.next;
        }

        return Array.from(tape.values()).filter(v => v === 1).length;
    }

    private parseBlueprint(lines: string[]): StateBlueprint {
        const startState = lines[0].match(/Begin in state (\w)/)![1];
        const steps = Number(lines[1].match(/after (\d+) steps/)![1]);

        const states = new Map<string, { 0: StateRule; 1: StateRule }>();
        let currentState = '';
        let currentValue: 0 | 1 = 0;
        let pendingWrite: 0 | 1 = 0;
        let pendingMove: 1 | -1 = 1;

        for (const line of lines) {
            const stateMatch = line.match(/In state (\w):/);
            if (stateMatch) {
                currentState = stateMatch[1];
                states.set(currentState, { 0: { write: 0, move: 1, next: '' }, 1: { write: 0, move: 1, next: '' } });
                continue;
            }

            const valueMatch = line.match(/If the current value is (\d):/);
            if (valueMatch) {
                currentValue = Number(valueMatch[1]) as 0 | 1;
                continue;
            }

            const writeMatch = line.match(/Write the value (\d)/);
            if (writeMatch) {
                pendingWrite = Number(writeMatch[1]) as 0 | 1;
                continue;
            }

            const moveMatch = line.match(/Move one slot to the (right|left)/);
            if (moveMatch) {
                pendingMove = moveMatch[1] === 'right' ? 1 : -1;
                continue;
            }

            const nextMatch = line.match(/Continue with state (\w)/);
            if (nextMatch) {
                states.get(currentState)![currentValue] = { write: pendingWrite, move: pendingMove, next: nextMatch[1] };
            }
        }

        return { startState, steps, states };
    }
}
