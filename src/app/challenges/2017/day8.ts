import { day } from '../../helpers/day';

const COMPARATORS: Record<string, (a: number, b: number) => boolean> = {
  '>': (a, b) => a > b,
  '<': (a, b) => a < b,
  '>=': (a, b) => a >= b,
  '<=': (a, b) => a <= b,
  '==': (a, b) => a === b,
  '!=': (a, b) => a !== b,
};

export class year2017day8 extends day {
  override title = "I Heard You Like Registers";

  override part1(): string {
    const { registers } = this.processInstructions();
    return `Largest final register value: ${Math.max(...registers.values())}`;
  }

  override part2(): string {
    const { highestEver } = this.processInstructions();
    return `Largest register value ever held: ${highestEver}`;
  }

  private processInstructions(): { registers: Map<string, number>; highestEver: number } {
    const registers = new Map<string, number>();
    let highestEver = 0;

    const getRegister = (name: string): number => registers.get(name) ?? 0;

    for (const line of this.input) {
      const [register, op, amountText, , conditionRegister, comparator, conditionValueText] = line.split(' ');
      const amount = Number(amountText);
      const conditionValue = Number(conditionValueText);

      if (COMPARATORS[comparator](getRegister(conditionRegister), conditionValue)) {
        const delta = op === 'inc' ? amount : -amount;
        const newValue = getRegister(register) + delta;
        registers.set(register, newValue);
        highestEver = Math.max(highestEver, newValue);
      }
    }

    return { registers, highestEver };
  }
}
