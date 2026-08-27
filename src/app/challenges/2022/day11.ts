import { day } from "../../helpers/day";
import { lcmAll } from "../../helpers/mathUtils";

interface Monkey {
    items: number[];
    operator: '+' | '*';
    operand: 'old' | number;
    divisor: number;
    ifTrue: number;
    ifFalse: number;
    inspections: number;
}

export class year2022day11 extends day {
  override title = "Monkey in the Middle";
    override part1(): string {
        const monkeys = this.parseMonkeys();
        this.runRounds(monkeys, 20, (item) => Math.floor(item / 3));

        return `Monkey business: ${this.monkeyBusiness(monkeys)}`;
    }

    override part2(): string {
        const monkeys = this.parseMonkeys();
        const modulus = lcmAll(monkeys.map((monkey) => monkey.divisor));
        this.runRounds(monkeys, 10000, (item) => item % modulus);

        return `Monkey business: ${this.monkeyBusiness(monkeys)}`;
    }

    private runRounds(monkeys: Monkey[], rounds: number, reduceWorry: (item: number) => number): void {
        for (let round = 0; round < rounds; round++) {
            for (const monkey of monkeys) {
                while (monkey.items.length > 0) {
                    const item = monkey.items.shift()!;
                    monkey.inspections++;

                    const operand = monkey.operand === 'old' ? item : monkey.operand;
                    const newItem = reduceWorry(monkey.operator === '+' ? item + operand : item * operand);

                    const target = newItem % monkey.divisor === 0 ? monkey.ifTrue : monkey.ifFalse;
                    monkeys[target].items.push(newItem);
                }
            }
        }
    }

    private monkeyBusiness(monkeys: Monkey[]): number {
        const inspections = monkeys.map((monkey) => monkey.inspections).sort((a, b) => b - a);
        return inspections[0] * inspections[1];
    }

    private parseMonkeys(): Monkey[] {
        const blocks = this.input.join('\n').split('\n\n');

        return blocks.map((block) => {
            const lines = block.split('\n');
            const items = lines[1].split(': ')[1].split(', ').map(Number);
            const [operator, operand] = lines[2].split('old ')[1].split(' ');

            return {
                items,
                operator: operator as '+' | '*',
                operand: operand === 'old' ? 'old' : Number(operand),
                divisor: Number(lines[3].split(' by ')[1]),
                ifTrue: Number(lines[4].split('monkey ')[1]),
                ifFalse: Number(lines[5].split('monkey ')[1]),
                inspections: 0,
            };
        });
    }
}
