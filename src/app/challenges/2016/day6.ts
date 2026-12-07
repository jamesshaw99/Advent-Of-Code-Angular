import { day } from '../../helpers/day';
import { countOccurrences } from '../../helpers/collections';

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
      const counts = countOccurrences(this.input.map(line => line[col]));
      message += [...counts.entries()].sort(([, a], [, b]) => compare(a, b))[0][0];
    }

    return message;
  }
}
