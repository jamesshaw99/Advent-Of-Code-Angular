import { day } from '../../helpers/day';

export class year2017day5 extends day {
  override title = "A Maze of Twisty Trampolines, All Alike";

  override part1(): string {
    return `Steps taken to exit the offset list: ${this.simulate(false)}`;
  }

  override part2(): string {
    return `Steps taken to exit the offset list with the new jump rule: ${this.simulate(true)}`;
  }

  private simulate(part2: boolean): number {
    const offsets = this.input.map(Number);
    let index = 0;
    let steps = 0;

    while (index >= 0 && index < offsets.length) {
      const offset = offsets[index];
      if (part2 && offset >= 3) {
        offsets[index]--;
      } else {
        offsets[index]++;
      }
      index += offset;
      steps++;
    }

    return steps;
  }
}
