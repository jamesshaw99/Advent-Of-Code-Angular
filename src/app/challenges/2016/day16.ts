import { day } from '../../helpers/day';

const PART1_DISK_LENGTH = 272;
const PART2_DISK_LENGTH = 35651584;

function toBits(text: string): Uint8Array {
  return Uint8Array.from(text, char => (char === '1' ? 1 : 0));
}

/**
 * Expands `initial` via the dragon curve (`a -> a + 0 + reverse(complement(a))`) until it
 * reaches at least `length` bits, then truncates to exactly `length`. Grows into a
 * preallocated `Uint8Array` sized to the final length up front to avoid the repeated
 * reallocation/copy that string concatenation would incur at this puzzle's scale (up to
 * tens of millions of bits for part 2).
 */
function expandToLength(initial: Uint8Array, length: number): Uint8Array {
  const result = new Uint8Array(length);
  result.set(initial.subarray(0, Math.min(initial.length, length)));
  let filled = Math.min(initial.length, length);

  while (filled < length) {
    const sourceLength = filled;
    result[filled] = 0;
    filled++;

    for (let i = 0; i < sourceLength && filled < length; i++) {
      result[filled] = result[sourceLength - 1 - i] === 1 ? 0 : 1;
      filled++;
    }
  }

  return result;
}

function computeChecksum(bits: Uint8Array): string {
  let current = bits;

  while (current.length % 2 === 0) {
    const next = new Uint8Array(current.length / 2);
    for (let i = 0; i < next.length; i++) {
      next[i] = current[2 * i] === current[2 * i + 1] ? 1 : 0;
    }
    current = next;
  }

  return current.join('');
}

export class year2016day16 extends day {
  override title = 'Dragon Checksum';

  override part1(): string {
    return `Checksum for the disk: ${this.fillAndChecksum(this.input[0], PART1_DISK_LENGTH)}`;
  }

  override part2(): string {
    return `Checksum for the larger disk: ${this.fillAndChecksum(this.input[0], PART2_DISK_LENGTH)}`;
  }

  fillAndChecksum(initial: string, length: number): string {
    return computeChecksum(expandToLength(toBits(initial), length));
  }
}
