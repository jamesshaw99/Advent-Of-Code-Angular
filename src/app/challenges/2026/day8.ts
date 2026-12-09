import { day } from '../../helpers/day';

export class year2026day8 extends day {
  override title = 'Word Pass';
  readonly PROTOCOL_OFFSET = 100000000000000n;
  seed = '';
  start = 0n;
  length = 0;

  override preChallenge(): void {
    this.seed = '';
    this.start = 0n;
    this.length = 0;

    for (const line of this.input.map(text => text.trim()).filter(text => text.length > 0)) {
      const match = line.match(/^(Seed|Password start|Password length):\s*(\S+)$/);
      if (!match) {
        throw new Error(`Unrecognised instruction: ${line}`);
      }
      const [, label, value] = match;
      if (label === 'Seed') {
        this.seed = value;
      } else if (label === 'Password start') {
        this.start = BigInt(value);
      } else {
        this.length = Number(value);
      }
    }
  }

  override part1(): string {
    return `The password is ${this.password()}`;
  }

  override part2(): string {
    return `The new password is ${this.password(this.start + this.PROTOCOL_OFFSET)}`;
  }

  password(start: bigint = this.start): string {
    let result = '';
    for (let i = 0; i < this.length; i++) {
      result += this.letterAt(start - 1n + BigInt(i));
    }
    return result;
  }

  extend(steps: number): string {
    let text = this.seed;
    for (let step = 1; step <= steps; step++) {
      text += [...text.slice(step - 1, 2 * step - 1)].reverse().join('');
    }
    return text;
  }

  /**
   * Finds the letter at a 0-indexed position of the extended string without building it.
   *
   * Step `N` writes its `N` letters starting at `L0 + N(N-1)/2`, where `L0` is the seed length.
   * The letter at offset `j` of that block is a reversed copy of the letter at `2N-2-j`. So any
   * position past the seed maps to a much earlier one (roughly `N²/2` becomes `2N`). Repeating
   * that until the position lands inside the seed takes only a few rounds, even for huge positions.
   */
  letterAt(position: bigint): string {
    if (this.seed.length < 2) {
      throw new Error('The seed must be at least 2 letters long');
    }

    const seedLength = BigInt(this.seed.length);
    let current = position;
    while (current >= seedLength) {
      const step = this.stepWriting(current - seedLength);
      const offset = current - seedLength - this.triangle(step);
      current = 2n * step - 2n - offset;
    }
    return this.seed[Number(current)];
  }

  private stepWriting(distance: bigint): bigint {
    let step = BigInt(Math.floor((1 + Math.sqrt(1 + 8 * Number(distance))) / 2));
    while (this.triangle(step + 1n) <= distance) {
      step++;
    }
    while (step > 1n && this.triangle(step) > distance) {
      step--;
    }
    return step;
  }

  private triangle(step: bigint): bigint {
    return (step * (step - 1n)) / 2n;
  }
}
