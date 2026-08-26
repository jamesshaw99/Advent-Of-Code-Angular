export type Registers = number[];

export interface Instruction {
  opcode: string;
  a: number;
  b: number;
  c: number;
}

function apply(registers: Registers, c: number, value: number): Registers {
  const next = [...registers];
  next[c] = value;
  return next;
}

export const OPCODES: Record<string, (r: Registers, a: number, b: number, c: number) => Registers> = {
  addr: (r, a, b, c) => apply(r, c, r[a] + r[b]),
  addi: (r, a, b, c) => apply(r, c, r[a] + b),
  mulr: (r, a, b, c) => apply(r, c, r[a] * r[b]),
  muli: (r, a, b, c) => apply(r, c, r[a] * b),
  banr: (r, a, b, c) => apply(r, c, r[a] & r[b]),
  bani: (r, a, b, c) => apply(r, c, r[a] & b),
  borr: (r, a, b, c) => apply(r, c, r[a] | r[b]),
  bori: (r, a, b, c) => apply(r, c, r[a] | b),
  setr: (r, a, _b, c) => apply(r, c, r[a]),
  seti: (r, a, _b, c) => apply(r, c, a),
  gtir: (r, a, b, c) => apply(r, c, a > r[b] ? 1 : 0),
  gtri: (r, a, b, c) => apply(r, c, r[a] > b ? 1 : 0),
  gtrr: (r, a, b, c) => apply(r, c, r[a] > r[b] ? 1 : 0),
  eqir: (r, a, b, c) => apply(r, c, a === r[b] ? 1 : 0),
  eqri: (r, a, b, c) => apply(r, c, r[a] === b ? 1 : 0),
  eqrr: (r, a, b, c) => apply(r, c, r[a] === r[b] ? 1 : 0),
};

export const OPCODE_NAMES = Object.keys(OPCODES);

/**
 * Parses a `"mnemonic a b c"` instruction line (day19/day21 style, where the
 * mnemonic is already known) into an {@link Instruction}.
 */
export function parseInstruction(line: string): Instruction {
  const [opcode, a, b, c] = line.trim().split(/\s+/);
  return { opcode, a: Number(a), b: Number(b), c: Number(c) };
}

export function runInstruction(registers: Registers, instruction: Instruction): Registers {
  return OPCODES[instruction.opcode](registers, instruction.a, instruction.b, instruction.c);
}
