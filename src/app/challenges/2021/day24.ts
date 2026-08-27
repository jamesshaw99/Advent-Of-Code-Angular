import { day } from '../../helpers/day';

export class year2021day24 extends day {
  override title = "Arithmetic Logic Unit";
  private programLines: string[] = [];

  override preChallenge(): void {
    this.programLines = this.input;
  }

  override part1(): string {
    return `Largest valid model number: ${this.solveMonad('max')}`;
  }

  override part2(): string {
    return `Smallest valid model number: ${this.solveMonad('min')}`;
  }

  /**
   * Extracts the 3 varying constants (divz, addx, addy) from each of the 14
   * repeated 18-instruction blocks that make up a MONAD program, defensively
   * verifying each block's instruction shape at the offsets known to vary
   * before trusting the extracted values, rather than blindly indexing.
   * @returns The divz/addx/addy constants for each of the 14 blocks, in order.
   */
  private extractBlockConstants(): { divz: number; addx: number; addy: number }[] {
    const blocks: { divz: number; addx: number; addy: number }[] = [];

    for (let b = 0; b < 14; b++) {
      const lines = this.programLines.slice(b * 18, b * 18 + 18);

      if (lines[0] !== 'inp w') {
        throw new Error(`Block ${b}: expected 'inp w' at offset 0, got '${lines[0]}'`);
      }
      if (!lines[4].startsWith('div z ')) {
        throw new Error(`Block ${b}: expected 'div z <n>' at offset 4, got '${lines[4]}'`);
      }
      if (!lines[5].startsWith('add x ')) {
        throw new Error(`Block ${b}: expected 'add x <n>' at offset 5, got '${lines[5]}'`);
      }
      if (!lines[15].startsWith('add y ')) {
        throw new Error(`Block ${b}: expected 'add y <n>' at offset 15, got '${lines[15]}'`);
      }

      blocks.push({
        divz: parseInt(lines[4].split(' ')[2], 10),
        addx: parseInt(lines[5].split(' ')[2], 10),
        addy: parseInt(lines[15].split(' ')[2], 10),
      });
    }

    return blocks;
  }

  /**
   * Solves for the largest or smallest 14-digit valid MONAD model number by
   * exploiting the push/pop structure inherent in AoC's day24 inputs: each
   * divz===1 block pushes a digit onto a stack, each divz===26 block pops the
   * most recent unmatched push and constrains its own digit to equal
   * `pushedDigit + push.addy + pop.addx`, so both digits in a matched pair can
   * be solved directly rather than brute-forcing all 9^14 combinations.
   * @param mode Whether to maximize or minimize each free digit in a pair.
   * @returns The 14-digit model number as a string.
   */
  private solveMonad(mode: 'max' | 'min'): string {
    const blocks = this.extractBlockConstants();
    const digits = new Array<number>(14).fill(0);
    const pushStack: { blockIndex: number; addy: number }[] = [];

    blocks.forEach((block, blockIndex) => {
      if (block.divz === 1) {
        pushStack.push({ blockIndex, addy: block.addy });
        return;
      }

      const push = pushStack.pop();
      if (!push) {
        throw new Error(`Block ${blockIndex}: encountered a pop block with no matching push block`);
      }

      const constant = push.addy + block.addx;

      if (mode === 'max') {
        digits[push.blockIndex] = constant >= 0 ? 9 - constant : 9;
      } else {
        digits[push.blockIndex] = constant >= 0 ? 1 : 1 - constant;
      }
      digits[blockIndex] = digits[push.blockIndex] + constant;

      if (digits[push.blockIndex] < 1 || digits[push.blockIndex] > 9 || digits[blockIndex] < 1 || digits[blockIndex] > 9) {
        throw new Error(`Blocks ${push.blockIndex}/${blockIndex}: constraint produced an out-of-range digit`);
      }
    });

    return digits.join('');
  }
}
