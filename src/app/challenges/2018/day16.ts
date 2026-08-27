import { day } from '../../helpers/day';
import { OPCODES, OPCODE_NAMES } from '../../helpers/elfcode';

interface Sample {
  before: number[];
  instruction: number[];
  after: number[];
}

export class year2018day16 extends day {
  override title = "Chronal Classification";
  private samples: Sample[] = [];
  private program: number[][] = [];

  override preChallenge(): void {
    this.samples = [];
    this.program = [];

    let i = this.skipBlankLines(0);
    while (i < this.input.length && this.input[i].startsWith('Before:')) {
      const before = this.parseNumbers(this.input[i]);
      const instruction = this.input[i + 1].trim().split(/\s+/).map(Number);
      const after = this.parseNumbers(this.input[i + 2]);
      this.samples.push({ before, instruction, after });
      i = this.skipBlankLines(i + 3);
    }

    for (let j = this.skipBlankLines(i); j < this.input.length; j++) {
      const line = this.input[j].trim();
      if (line === '') {
        continue;
      }
      this.program.push(line.split(/\s+/).map(Number));
    }
  }

  override part1(): string {
    const count = this.samples.filter(sample => this.matchingOpcodes(sample).length >= 3).length;
    return `Samples behaving like 3+ opcodes: ${count}`;
  }

  override part2(): string {
    const resolved = this.resolveOpcodeNames();
    let registers = [0, 0, 0, 0];

    for (const [opcodeNumber, a, b, c] of this.program) {
      const mnemonic = resolved.get(opcodeNumber)!;
      registers = OPCODES[mnemonic](registers, a, b, c);
    }

    return `Register 0 after execution: ${registers[0]}`;
  }

  private resolveOpcodeNames(): Map<number, string> {
    const candidates = new Map<number, Set<string>>();
    for (const sample of this.samples) {
      const opcodeNumber = sample.instruction[0];
      const matches = new Set(this.matchingOpcodes(sample));
      const existing = candidates.get(opcodeNumber);
      candidates.set(opcodeNumber, existing ? new Set([...existing].filter(name => matches.has(name))) : matches);
    }

    const resolved = new Map<number, string>();
    while (resolved.size < candidates.size) {
      for (const [opcodeNumber, names] of candidates) {
        if (resolved.has(opcodeNumber) || names.size !== 1) {
          continue;
        }
        const [mnemonic] = names;
        resolved.set(opcodeNumber, mnemonic);
        for (const [otherNumber, otherNames] of candidates) {
          if (otherNumber !== opcodeNumber) {
            otherNames.delete(mnemonic);
          }
        }
      }
    }

    return resolved;
  }

  private matchingOpcodes(sample: Sample): string[] {
    const [, a, b, c] = sample.instruction;
    return OPCODE_NAMES.filter(name => {
      const result = OPCODES[name](sample.before, a, b, c);
      return JSON.stringify(result) === JSON.stringify(sample.after);
    });
  }

  private parseNumbers(line: string): number[] {
    return (line.match(/-?\d+/g) ?? []).map(Number);
  }

  private skipBlankLines(index: number): number {
    let i = index;
    while (i < this.input.length && this.input[i].trim() === '') {
      i++;
    }
    return i;
  }
}
