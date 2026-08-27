import { day } from '../../helpers/day';

export class year2017day9 extends day {
  override title = "Stream Processing";

  override part1(): string {
    return `Total group score: ${this.process().score}`;
  }

  override part2(): string {
    return `Total non-canceled garbage character count: ${this.process().garbageCount}`;
  }

  private process(): { score: number; garbageCount: number } {
    const stream = this.input[0];
    let depth = 0;
    let score = 0;
    let garbageCount = 0;
    let inGarbage = false;

    for (let i = 0; i < stream.length; i++) {
      const char = stream[i];

      if (inGarbage) {
        if (char === '!') {
          i++;
        } else if (char === '>') {
          inGarbage = false;
        } else {
          garbageCount++;
        }
        continue;
      }

      if (char === '{') {
        depth++;
        score += depth;
      } else if (char === '}') {
        depth--;
      } else if (char === '<') {
        inGarbage = true;
      }
    }

    return { score, garbageCount };
  }
}
