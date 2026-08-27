import { day } from '../../helpers/day';
import { parseCharGrid } from '../../helpers/grid';

export class year2021day25 extends day {
  override title = "Sea Cucumber";
  private initialGrid: { data: Uint8Array<ArrayBufferLike>; width: number; height: number } = {
    data: new Uint8Array(0),
    width: 0,
    height: 0,
  };

  override preChallenge(): void {
    const charGrid = parseCharGrid(this.input);
    const height = charGrid.length;
    const width = charGrid[0].length;
    const data = new Uint8Array(width * height);

    for (let row = 0; row < height; row++) {
      for (let col = 0; col < width; col++) {
        const char = charGrid[row][col];
        data[row * width + col] = char === '>' ? 1 : char === 'v' ? 2 : 0;
      }
    }

    this.initialGrid = { data, width, height };
  }

  override part1(): string {
    return `First step with no movement: ${this.runUntilStable()}`;
  }

  override part2(): string {
    return 'I Won';
  }

  private runUntilStable(): number {
    const { width, height } = this.initialGrid;
    let current: Uint8Array<ArrayBufferLike> = new Uint8Array(this.initialGrid.data);
    let stepNumber = 0;

    while (true) {
      stepNumber++;

      const { grid: afterEast, moved: eastMoved } = this.performHalfStep(current, width, height, 1);
      const { grid: afterSouth, moved: southMoved } = this.performHalfStep(afterEast, width, height, 2);
      current = afterSouth;

      if (!eastMoved && !southMoved) {
        return stepNumber;
      }
    }
  }

  private performHalfStep(
    source: Uint8Array<ArrayBufferLike>,
    width: number,
    height: number,
    facing: 1 | 2
  ): { grid: Uint8Array<ArrayBufferLike>; moved: boolean } {
    const destination = new Uint8Array(source);
    let moved = false;

    for (let row = 0; row < height; row++) {
      for (let col = 0; col < width; col++) {
        const index = row * width + col;
        if (source[index] !== facing) continue;

        const targetRow = facing === 2 ? (row + 1) % height : row;
        const targetCol = facing === 1 ? (col + 1) % width : col;
        const targetIndex = targetRow * width + targetCol;

        if (source[targetIndex] === 0) {
          destination[index] = 0;
          destination[targetIndex] = facing;
          moved = true;
        }
      }
    }

    return { grid: destination, moved };
  }
}
