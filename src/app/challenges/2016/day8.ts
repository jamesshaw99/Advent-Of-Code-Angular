import { day } from '../../helpers/day';

const SCREEN_WIDTH = 50;
const SCREEN_HEIGHT = 6;

export class year2016day8 extends day {
  override title = 'Two-Factor Authentication';

  override part1(): string {
    const screen = this.render(SCREEN_WIDTH, SCREEN_HEIGHT);
    const litCount = screen.reduce((sum, row) => sum + row.filter(Boolean).length, 0);
    return `Lit pixels: ${litCount}`;
  }

  override part2(): string {
    const screen = this.render(SCREEN_WIDTH, SCREEN_HEIGHT);
    const rendered = screen.map(row => row.map(lit => (lit ? '#' : '.')).join('')).join('\n');
    return `Screen contents:\n${rendered}`;
  }

  render(width: number, height: number): boolean[][] {
    const screen = Array.from({ length: height }, () => new Array<boolean>(width).fill(false));

    for (const line of this.input) {
      const rectMatch = line.match(/^rect (\d+)x(\d+)$/);
      const rowMatch = line.match(/^rotate row y=(\d+) by (\d+)$/);
      const colMatch = line.match(/^rotate column x=(\d+) by (\d+)$/);

      if (rectMatch) {
        const [, rectWidth, rectHeight] = rectMatch.map(Number);
        for (let y = 0; y < rectHeight; y++) {
          for (let x = 0; x < rectWidth; x++) {
            screen[y][x] = true;
          }
        }
      } else if (rowMatch) {
        const [, y, amount] = rowMatch.map(Number);
        screen[y] = rotateLine(screen[y], amount);
      } else if (colMatch) {
        const [, x, amount] = colMatch.map(Number);
        const column = screen.map(row => row[x]);
        const rotated = rotateLine(column, amount);
        rotated.forEach((value, y) => (screen[y][x] = value));
      }
    }

    return screen;
  }
}

function rotateLine(line: boolean[], amount: number): boolean[] {
  const shift = amount % line.length;
  if (shift === 0) {
    return [...line];
  }
  return line.slice(-shift).concat(line.slice(0, line.length - shift));
}
