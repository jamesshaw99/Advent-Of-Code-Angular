import { day } from '../../helpers/day';

export class year2017day3 extends day {
  override title = "Spiral Memory";

  override part1(): string {
    const target = parseInt(this.input[0], 10);

    let x = 0;
    let y = 0;
    let dirIndex = 0;
    const directions = [
      { dx: 1, dy: 0 },
      { dx: 0, dy: 1 },
      { dx: -1, dy: 0 },
      { dx: 0, dy: -1 },
    ];
    let current = 1;
    let stepsInLeg = 1;
    let legsCompleted = 0;

    while (current < target) {
      const { dx, dy } = directions[dirIndex];
      for (let i = 0; i < stepsInLeg && current < target; i++) {
        x += dx;
        y += dy;
        current++;
      }
      dirIndex = (dirIndex + 1) % 4;
      legsCompleted++;
      if (legsCompleted % 2 === 0) {
        stepsInLeg++;
      }
    }

    return `Manhattan distance from square 1: ${Math.abs(x) + Math.abs(y)}`;
  }

  override part2(): string {
    const target = parseInt(this.input[0], 10);

    const values = new Map<string, number>();
    const key = (x: number, y: number) => `${x},${y}`;
    values.set(key(0, 0), 1);

    let x = 0;
    let y = 0;
    let dirIndex = 0;
    const directions = [
      { dx: 1, dy: 0 },
      { dx: 0, dy: 1 },
      { dx: -1, dy: 0 },
      { dx: 0, dy: -1 },
    ];
    let stepsInLeg = 1;
    let legsCompleted = 0;

    while (true) {
      const { dx, dy } = directions[dirIndex];
      for (let i = 0; i < stepsInLeg; i++) {
        x += dx;
        y += dy;

        let sum = 0;
        for (let nx = x - 1; nx <= x + 1; nx++) {
          for (let ny = y - 1; ny <= y + 1; ny++) {
            if (nx === x && ny === y) continue;
            sum += values.get(key(nx, ny)) ?? 0;
          }
        }
        values.set(key(x, y), sum);

        if (sum > target) {
          return `First spiral value greater than the input: ${sum}`;
        }
      }
      dirIndex = (dirIndex + 1) % 4;
      legsCompleted++;
      if (legsCompleted % 2 === 0) {
        stepsInLeg++;
      }
    }
  }
}
