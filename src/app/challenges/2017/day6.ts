import { day } from '../../helpers/day';

export class year2017day6 extends day {
  override title = "Memory Reallocation";

  override part1(): string {
    return `Redistribution cycles until a configuration repeats: ${this.redistribute().steps}`;
  }

  override part2(): string {
    const { steps, firstSeen } = this.redistribute();
    return `Length of the repeating cycle: ${steps - firstSeen}`;
  }

  private redistribute(): { steps: number; firstSeen: number } {
    const banks = this.input[0].split(/\s+/).map(Number);
    const seen = new Map<string, number>();
    let steps = 0;

    while (!seen.has(banks.join(','))) {
      seen.set(banks.join(','), steps);

      let index = banks.indexOf(Math.max(...banks));
      let blocks = banks[index];
      banks[index] = 0;

      while (blocks > 0) {
        index = (index + 1) % banks.length;
        banks[index]++;
        blocks--;
      }

      steps++;
    }

    return { steps, firstSeen: seen.get(banks.join(','))! };
  }
}
