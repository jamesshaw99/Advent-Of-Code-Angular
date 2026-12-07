import { day } from '../../helpers/day';

export class year2026day2 extends day {
  override title = 'Fulminating Farmland';
  readonly COLOURS = 'roygbv';
  program = '';

  override preChallenge(): void {
    this.program = this.input.join('').replace(/\s/g, '');
  }

  override part1(): string {
    return `The robot travels a total distance of ${this.totalDistance(this.program)}`;
  }

  override part2(): string {
    return `The rearranged program travels a total distance of ${this.totalDistance(this.rearrange(this.program))}`;
  }

  rearrange(program: string): string {
    const size = this.COLOURS.length;
    const remaining = new Array<number>(size).fill(0);
    for (const colour of program) {
      remaining[this.COLOURS.indexOf(colour)]++;
    }

    let position = 0;
    let rearranged = '';
    while (rearranged.length < program.length) {
      for (let back = 0; back < size; back++) {
        const target = (position - back + size) % size;
        if (remaining[target] > 0) {
          remaining[target]--;
          rearranged += this.COLOURS[target];
          position = target;
          break;
        }
      }
    }

    return rearranged;
  }

  totalDistance(program: string): number {
    let position = 0;
    let total = 0;

    for (const colour of program) {
      const target = this.COLOURS.indexOf(colour);
      const distance = this.distanceTo(position, target);
      total += distance;
      position = target;
    }

    return total;
  }

  distanceTo(from: number, to: number): number {
    const size = this.COLOURS.length;
    return (to - from + size) % size || size;
  }
}
