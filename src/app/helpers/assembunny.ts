export type AssembunnyOperand = { register: string } | { value: number };

export interface AssembunnyInstruction {
  opcode: string;
  operands: AssembunnyOperand[];
}

export interface AssembunnyState {
  registers: Record<string, number>;
  pointer: number;
}

function parseOperand(token: string): AssembunnyOperand {
  return /^-?\d+$/.test(token) ? { value: Number(token) } : { register: token };
}

export function parseAssembunny(lines: string[]): AssembunnyInstruction[] {
  return lines
    .filter(line => line.trim().length > 0)
    .map(line => {
      const [opcode, ...tokens] = line.trim().split(/\s+/);
      return { opcode, operands: tokens.map(parseOperand) };
    });
}

function resolve(operand: AssembunnyOperand, registers: Record<string, number>): number {
  return 'value' in operand ? operand.value : (registers[operand.register] ?? 0);
}

/**
 * Runs an assembunny program (`cpy`, `inc`, `dec`, `jnz`, and the self-modifying `tgl`/output
 * `out` extensions) to completion, starting from `initialRegisters`. `tgl` mutates the
 * instruction list in place (toggling `inc`↔`dec` for one-operand instructions and `jnz`↔`cpy`
 * for two-operand ones), so a fresh `parseAssembunny` result should be passed per run.
 * `onOutput`, if given, is called for each `out` and can throw/return `false`'s caller-side
 * signal via `maxOutputs` to stop early (e.g. day25's infinite clock-signal search).
 * @param instructions Parsed program, mutated in place by any `tgl` instructions it contains.
 * @param initialRegisters Starting register values (unset registers default to 0).
 * @param onOutput Optional callback invoked with each `out` value, in order.
 * @param maxOutputs Optional cap on the number of `out` values collected before stopping.
 * @returns The final register values once the pointer runs past the end of the program.
 */
export function runAssembunny(
  instructions: AssembunnyInstruction[],
  initialRegisters: Record<string, number>,
  onOutput?: (value: number) => void,
  maxOutputs = Infinity
): Record<string, number> {
  const registers = { ...initialRegisters };
  let pointer = 0;
  let outputCount = 0;

  while (pointer >= 0 && pointer < instructions.length) {
    const { opcode, operands } = instructions[pointer];

    switch (opcode) {
      case 'cpy': {
        const [source, destination] = operands;
        if ('register' in destination) {
          registers[destination.register] = resolve(source, registers);
        }
        pointer++;
        break;
      }
      case 'inc': {
        const [target] = operands;
        if ('register' in target) {
          registers[target.register] = (registers[target.register] ?? 0) + 1;
        }
        pointer++;
        break;
      }
      case 'dec': {
        const [target] = operands;
        if ('register' in target) {
          registers[target.register] = (registers[target.register] ?? 0) - 1;
        }
        pointer++;
        break;
      }
      case 'jnz': {
        const [test, offset] = operands;
        pointer += resolve(test, registers) !== 0 ? resolve(offset, registers) : 1;
        break;
      }
      case 'tgl': {
        const [offset] = operands;
        const targetIndex = pointer + resolve(offset, registers);
        const target = instructions[targetIndex];
        if (target) {
          if (target.operands.length === 1) {
            target.opcode = target.opcode === 'inc' ? 'dec' : 'inc';
          } else {
            target.opcode = target.opcode === 'jnz' ? 'cpy' : 'jnz';
          }
        }
        pointer++;
        break;
      }
      case 'out': {
        const [source] = operands;
        onOutput?.(resolve(source, registers));
        outputCount++;
        if (outputCount >= maxOutputs) {
          return registers;
        }
        pointer++;
        break;
      }
      default:
        pointer++;
    }
  }

  return registers;
}
