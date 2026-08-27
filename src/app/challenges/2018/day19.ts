import { day } from '../../helpers/day';
import { Instruction, parseInstruction, runInstruction } from '../../helpers/elfcode';

export class year2018day19 extends day {
  override title = "Go With The Flow";
  private ipRegister = 0;
  private instructions: Instruction[] = [];

  override preChallenge(): void {
    const [ipLine, ...rest] = this.input;
    this.ipRegister = Number(ipLine.trim().split(/\s+/)[1]);
    this.instructions = rest.filter(line => line.trim() !== '').map(parseInstruction);
  }

  override part1(): string {
    const registers = this.execute([0, 0, 0, 0, 0, 0]);
    return `Register 0: ${registers[0]}`;
  }

  override part2(): string {
    const target = this.discoverTarget([1, 0, 0, 0, 0, 0]);
    return `Register 0: ${this.sumOfDivisors(target)}`;
  }

  private execute(initialRegisters: number[]): number[] {
    let registers = [...initialRegisters];
    let ip = 0;

    while (ip >= 0 && ip < this.instructions.length) {
      registers[this.ipRegister] = ip;
      registers = runInstruction(registers, this.instructions[ip]);
      ip = registers[this.ipRegister] + 1;
    }

    return registers;
  }

  /**
   * The real AoC day 19 part 2 input is structured so that, once the initial
   * multiplication phase has finished, the largest value held across all
   * registers is the number whose divisors the nested-loop trial-division
   * program is (slowly) summing. Running the VM instruction-by-instruction
   * far enough to reach that point, then reading the registers directly, is
   * therefore enough to recover the target without emulating the slow loops
   * to completion.
   */
  private discoverTarget(initialRegisters: number[], instructionBudget = 100000): number {
    let registers = [...initialRegisters];
    let ip = 0;
    let steps = 0;

    while (ip >= 0 && ip < this.instructions.length && steps < instructionBudget) {
      registers[this.ipRegister] = ip;
      registers = runInstruction(registers, this.instructions[ip]);
      ip = registers[this.ipRegister] + 1;
      steps++;
    }

    return Math.max(...registers);
  }

  private sumOfDivisors(target: number): number {
    let sum = 0;
    for (let i = 1; i * i <= target; i++) {
      if (target % i === 0) {
        sum += i;
        const paired = target / i;
        if (paired !== i) {
          sum += paired;
        }
      }
    }
    return sum;
  }
}
