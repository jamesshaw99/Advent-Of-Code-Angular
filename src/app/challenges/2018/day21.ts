import { day } from '../../helpers/day';
import { Instruction, parseInstruction, runInstruction } from '../../helpers/elfcode';

const COMPARE_OPCODES = ['eqrr', 'eqri', 'eqir'];

interface HashChainParams {
  hashRegister: number;
  seedRegister: number;
  seed: number;
  multiplier: number;
  mask: number;
  byteMask: number;
  divisor: number;
}

export class year2018day21 extends day {
  override title = "Chronal Conversion";
  private ipRegister = 0;
  private instructions: Instruction[] = [];

  override preChallenge(): void {
    const [ipLine, ...rest] = this.input;
    this.ipRegister = Number(ipLine.trim().split(/\s+/)[1]);
    this.instructions = rest.filter(line => line.trim() !== '').map(parseInstruction);
  }

  override part1(): string {
    const candidates = this.collectCandidatesByVm(1);
    return `Register 0: ${candidates[0]}`;
  }

  override part2(): string {
    const firstCandidate = this.collectCandidatesByVm(1)[0];
    const candidates = this.collectCandidatesFast(firstCandidate) ?? this.collectCandidatesByVm(Number.MAX_SAFE_INTEGER);
    return `Register 0: ${candidates[candidates.length - 1]}`;
  }

  /**
   * Runs the ip-bound program, watching the single instruction that compares
   * some register against register 0 to decide when the program halts. Each
   * time that instruction is about to run, the value the other side of the
   * comparison currently holds is a "candidate" register 0 seed that would
   * make the program halt on this pass. Collects candidates in the order
   * they occur (stopping early once `limit` are found, or once a candidate
   * repeats, since a repeat means the sequence has started cycling).
   *
   * Only practical for a handful of candidates: the real puzzle's per-candidate
   * hash step is itself a slow counting-division loop when interpreted
   * instruction-by-instruction (hundreds of thousands of VM steps per
   * candidate), so finding the full cycle this way would need billions of
   * steps. {@link collectCandidatesFast} exists to avoid that for part 2.
   */
  private collectCandidatesByVm(limit: number, instructionBudget = 50000000): number[] {
    const compareIndex = this.instructions.findIndex(
      instruction => COMPARE_OPCODES.includes(instruction.opcode) && this.candidateFor(instruction, [0, 0, 0, 0, 0, 0]) !== null
    );
    if (compareIndex === -1) {
      const registers = this.execute([0, 0, 0, 0, 0, 0], instructionBudget);
      return [registers[0]];
    }

    const compareInstruction = this.instructions[compareIndex];
    const seen = new Set<number>();
    const ordered: number[] = [];
    let registers = [0, 0, 0, 0, 0, 0];
    let ip = 0;
    let steps = 0;

    while (ip >= 0 && ip < this.instructions.length && steps < instructionBudget) {
      if (ip === compareIndex) {
        const candidate = this.candidateFor(compareInstruction, registers);
        if (candidate !== null) {
          if (seen.has(candidate)) {
            break;
          }
          seen.add(candidate);
          ordered.push(candidate);
          if (ordered.length >= limit) {
            break;
          }
        }
      }
      registers[this.ipRegister] = ip;
      registers = runInstruction(registers, this.instructions[ip]);
      ip = registers[this.ipRegister] + 1;
      steps++;
    }

    return ordered;
  }

  /**
   * Generates the full candidate sequence using a native reimplementation of
   * the program's hash step instead of interpreting it instruction-by-instruction,
   * so each candidate costs a handful of arithmetic operations rather than a
   * few hundred thousand VM steps. The hash parameters are extracted from the
   * program's structure (not hardcoded instruction positions), and the first
   * candidate produced this way is cross-checked against a real VM run before
   * being trusted; returns `null` if extraction fails or disagrees, so the
   * caller can fall back to the (bounded, possibly incomplete) VM-based search.
   */
  private collectCandidatesFast(expectedFirstCandidate: number | undefined): number[] | null {
    const params = this.extractHashChainParams();
    if (!params || expectedFirstCandidate === undefined) {
      return null;
    }

    const seen = new Set<number>();
    const ordered: number[] = [];
    let candidate = 0;

    for (let i = 0; i < 1000000; i++) {
      candidate = this.nextHashCandidate(candidate, params);
      if (i === 0 && candidate !== expectedFirstCandidate) {
        return null;
      }
      if (seen.has(candidate)) {
        break;
      }
      seen.add(candidate);
      ordered.push(candidate);
    }

    return ordered;
  }

  private nextHashCandidate(previous: number, params: HashChainParams): number {
    let remaining = previous | 65536;
    let value = params.seed;

    while (remaining !== 0) {
      value = ((value + (remaining & params.byteMask)) * params.multiplier) & params.mask;
      remaining = Math.floor(remaining / params.divisor);
    }

    return value;
  }

  private extractHashChainParams(): HashChainParams | null {
    const boriIndex = this.instructions.findIndex(instruction => instruction.opcode === 'bori' && instruction.b === 65536);
    if (boriIndex === -1) {
      return null;
    }
    const hashRegister = this.instructions[boriIndex].a;
    const seedRegister = this.instructions[boriIndex].c;

    const seedInstruction = this.instructions.find(
      (instruction, index) => index > boriIndex && instruction.opcode === 'seti' && instruction.c === hashRegister
    );
    const multiplyInstruction = this.instructions.find(
      (instruction, index) => index > boriIndex && instruction.opcode === 'muli' && instruction.a === hashRegister && instruction.c === hashRegister
    );
    const maskInstruction = this.instructions.find(
      (instruction, index) => index > boriIndex && instruction.opcode === 'bani' && instruction.a === hashRegister && instruction.c === hashRegister
    );
    const byteMaskInstruction = this.instructions.find(
      (instruction, index) => index > boriIndex && instruction.opcode === 'bani' && instruction.a === seedRegister
    );
    const divisorInstruction = this.instructions.find(
      (instruction, index) => index > boriIndex && instruction.opcode === 'muli' && instruction.a === instruction.c && instruction.a !== hashRegister
    );

    if (!seedInstruction || !multiplyInstruction || !maskInstruction || !byteMaskInstruction || !divisorInstruction) {
      return null;
    }

    return {
      hashRegister,
      seedRegister,
      seed: seedInstruction.a,
      multiplier: multiplyInstruction.b,
      mask: maskInstruction.b,
      byteMask: byteMaskInstruction.b,
      divisor: divisorInstruction.b,
    };
  }

  private candidateFor(instruction: Instruction, registers: number[]): number | null {
    if (instruction.opcode === 'eqrr') {
      if (instruction.a === 0) {
        return registers[instruction.b];
      }
      if (instruction.b === 0) {
        return registers[instruction.a];
      }
      return null;
    }
    if (instruction.opcode === 'eqri' && instruction.a === 0) {
      return instruction.b;
    }
    if (instruction.opcode === 'eqir' && instruction.b === 0) {
      return instruction.a;
    }
    return null;
  }

  private execute(initialRegisters: number[], instructionBudget: number): number[] {
    let registers = [...initialRegisters];
    let ip = 0;
    let steps = 0;

    while (ip >= 0 && ip < this.instructions.length && steps < instructionBudget) {
      registers[this.ipRegister] = ip;
      registers = runInstruction(registers, this.instructions[ip]);
      ip = registers[this.ipRegister] + 1;
      steps++;
    }

    return registers;
  }
}
