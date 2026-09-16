import { day } from '../../helpers/day';

interface Disc {
  positions: number;
  startPosition: number;
}

function parseDiscs(lines: string[]): Disc[] {
  return lines.map(line => {
    const match = line.match(/has (\d+) positions; at time=0, it is at position (\d+)/)!;
    return { positions: Number(match[1]), startPosition: Number(match[2]) };
  });
}

function findFirstAlignedTime(discs: Disc[]): number {
  for (let time = 0; ; time++) {
    const aligned = discs.every(
      (disc, index) => (disc.startPosition + time + index + 1) % disc.positions === 0
    );
    if (aligned) {
      return time;
    }
  }
}

export class year2016day15 extends day {
  override title = 'Timing is Everything';

  override part1(): string {
    return `First time the capsule falls through every disc: ${findFirstAlignedTime(parseDiscs(this.input))}`;
  }

  override part2(): string {
    const discs = [...parseDiscs(this.input), { positions: 11, startPosition: 0 }];
    return `First time with an extra disc added: ${findFirstAlignedTime(discs)}`;
  }
}
