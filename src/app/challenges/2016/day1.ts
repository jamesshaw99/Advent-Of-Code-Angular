import { day } from '../../helpers/day';
import { manhattanDistance } from '../../helpers/grid';

const HEADINGS: [number, number][] = [
  [0, 1],
  [1, 0],
  [0, -1],
  [-1, 0],
];

export class year2016day1 extends day {
  override title = 'No Time for a Taxicab';

  override part1(): string {
    const { x, y } = this.walk().finish;
    return `Blocks away from Easter Bunny HQ: ${manhattanDistance(0, 0, x, y)}`;
  }

  override part2(): string {
    const { firstRevisit } = this.walk();
    if (!firstRevisit) {
      return 'No location was visited twice';
    }
    return `Blocks away from the first location visited twice: ${manhattanDistance(0, 0, firstRevisit.x, firstRevisit.y)}`;
  }

  private walk(): { finish: { x: number; y: number }; firstRevisit: { x: number; y: number } | null } {
    const instructions = this.input[0].split(', ').map(token => ({
      turn: token[0] as 'L' | 'R',
      distance: Number(token.slice(1)),
    }));

    let x = 0;
    let y = 0;
    let headingIndex = 0;
    const visited = new Set<string>(['0,0']);
    let firstRevisit: { x: number; y: number } | null = null;

    for (const { turn, distance } of instructions) {
      headingIndex = (headingIndex + (turn === 'R' ? 1 : 3)) % 4;
      const [dx, dy] = HEADINGS[headingIndex];

      for (let step = 0; step < distance; step++) {
        x += dx;
        y += dy;
        const key = `${x},${y}`;
        if (!firstRevisit && visited.has(key)) {
          firstRevisit = { x, y };
        }
        visited.add(key);
      }
    }

    return { finish: { x, y }, firstRevisit };
  }
}
