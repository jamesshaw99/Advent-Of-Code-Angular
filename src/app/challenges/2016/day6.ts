import { day } from '../../helpers/day';

export class year2016day6 extends day {
  override title = 'Signals and Noise';

  override part1(): string {
    return `Error-corrected message: ${this.decode((a, b) => b - a)}`;
  }

  override part2(): string {
    return `Error-corrected message using the modified repetition code: ${this.decode((a, b) => a - b)}`;
  }

  private decode(compare: (a: number, b: number) => number): string {
    const width = this.input[0].length;
    let message = '';

    for (let col = 0; col < width; col++) {
      const counts = new Map<string, number>();
      for (const line of this.input) {
        const char = line[col];
        counts.set(char, (counts.get(char) ?? 0) + 1);
      }
      message += [...counts.entries()].sort(([, a], [, b]) => compare(a, b))[0][0];
    }

    return message;
  }
}
