import { day } from '../../helpers/day';
import { AssembunnyInstruction, AssembunnyOperand, parseAssembunny } from '../../helpers/assembunny';

function resolve(operand: AssembunnyOperand, registers: Record<string, number>): number {
  return 'value' in operand ? operand.value : (registers[operand.register] ?? 0);
}

function registerName(operand: AssembunnyOperand): string | null {
  return 'register' in operand ? operand.register : null;
}

/**
 * Detects the classic assembunny "multiply via repeated increment" idiom starting at `pointer`:
 *   cpy <value> c; inc a; dec c; jnz c -2; dec d; jnz d -5
 * which otherwise costs `value * d` individual instruction steps. When matched, the whole
 * block is replaced by the single arithmetic update it computes, which is what makes running
 * this program with a large initial `a` (part 2) tractable.
 */
function matchMultiplyLoop(instructions: AssembunnyInstruction[], pointer: number): { targetRegister: string; sourceValue: AssembunnyOperand; countRegister: string; outerCountRegister: string } | null {
  const block = instructions.slice(pointer, pointer + 6);
  if (block.length < 6) {
    return null;
  }
  const [copy, increment, decrementCount, jumpCount, decrementOuter, jumpOuter] = block;

  const opcodesMatch =
    copy.opcode === 'cpy' &&
    copy.operands.length === 2 &&
    increment.opcode === 'inc' &&
    increment.operands.length === 1 &&
    decrementCount.opcode === 'dec' &&
    decrementCount.operands.length === 1 &&
    jumpCount.opcode === 'jnz' &&
    jumpCount.operands.length === 2 &&
    decrementOuter.opcode === 'dec' &&
    decrementOuter.operands.length === 1 &&
    jumpOuter.opcode === 'jnz' &&
    jumpOuter.operands.length === 2;

  if (!opcodesMatch) {
    return null;
  }

  const countRegister = registerName(copy.operands[1]);
  const targetRegister = registerName(increment.operands[0]);
  const outerCountRegister = registerName(decrementOuter.operands[0]);

  const shapeMatches =
    countRegister !== null &&
    targetRegister !== null &&
    outerCountRegister !== null &&
    registerName(decrementCount.operands[0]) === countRegister &&
    registerName(jumpCount.operands[0]) === countRegister &&
    'value' in jumpCount.operands[1] &&
    jumpCount.operands[1].value === -2 &&
    'value' in jumpOuter.operands[1] &&
    jumpOuter.operands[1].value === -5 &&
    registerName(jumpOuter.operands[0]) === outerCountRegister;

  return shapeMatches ? { targetRegister: targetRegister!, sourceValue: copy.operands[0], countRegister: countRegister!, outerCountRegister: outerCountRegister! } : null;
}

export class year2016day23 extends day {
  override title = 'Safe Cracking';

  override part1(): string {
    return `Value left in register a with the safe cracking program: ${this.runProgram(this.input, 7)}`;
  }

  override part2(): string {
    return `Value left in register a with the safe cracking program: ${this.runProgram(this.input, 12)}`;
  }

  runProgram(programLines: string[], initialA: number): number {
    const instructions = parseAssembunny(programLines);
    const registers: Record<string, number> = { a: initialA, b: 0, c: 0, d: 0 };
    let pointer = 0;

    while (pointer >= 0 && pointer < instructions.length) {
      const multiplyLoop = matchMultiplyLoop(instructions, pointer);
      if (multiplyLoop) {
        const multiplier = resolve(multiplyLoop.sourceValue, registers);
        registers[multiplyLoop.targetRegister] =
          (registers[multiplyLoop.targetRegister] ?? 0) + multiplier * (registers[multiplyLoop.outerCountRegister] ?? 0);
        registers[multiplyLoop.countRegister] = 0;
        registers[multiplyLoop.outerCountRegister] = 0;
        pointer += 6;
        continue;
      }

      const { opcode, operands } = instructions[pointer];

      switch (opcode) {
        case 'cpy': {
          const [source, destination] = operands;
          const destinationName = registerName(destination);
          if (destinationName) {
            registers[destinationName] = resolve(source, registers);
          }
          pointer++;
          break;
        }
        case 'inc': {
          const name = registerName(operands[0]);
          if (name) {
            registers[name] = (registers[name] ?? 0) + 1;
          }
          pointer++;
          break;
        }
        case 'dec': {
          const name = registerName(operands[0]);
          if (name) {
            registers[name] = (registers[name] ?? 0) - 1;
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
          const targetIndex = pointer + resolve(operands[0], registers);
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
        default:
          pointer++;
      }
    }

    return registers['a'];
  }
}
