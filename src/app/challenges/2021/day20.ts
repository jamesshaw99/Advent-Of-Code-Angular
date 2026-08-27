import { day } from '../../helpers/day';

export class year2021day20 extends day {
  override title = "Trench Map";
  private enhancementAlgorithm = '';
  private initialGrid: { data: Uint8Array; width: number; height: number } = {
    data: new Uint8Array(0),
    width: 0,
    height: 0,
  };

  override preChallenge(): void {
    this.enhancementAlgorithm = this.input[0];

    const rows = this.input.slice(2).filter((row) => row.length > 0);
    const width = rows[0].length;
    const height = rows.length;
    const data = new Uint8Array(width * height);

    for (let row = 0; row < height; row++) {
      for (let col = 0; col < width; col++) {
        data[row * width + col] = rows[row][col] === '#' ? 1 : 0;
      }
    }

    this.initialGrid = { data, width, height };
  }

  override part1(): string {
    return `Lit pixels after 2 steps: ${this.runSteps(2)}`;
  }

  override part2(): string {
    return `Lit pixels after 50 steps: ${this.runSteps(50)}`;
  }

  /**
   * Simulates the given number of image enhancement steps using a flat,
   * fixed-size, double-buffered pixel array rather than per-pixel Set/Map
   * bookkeeping, which keeps each step a simple linear scan.
   *
   * The image is conceptually infinite, filled with a uniform background
   * pixel that can itself flip between dark and lit every step (when
   * enhancementAlgorithm[0] is '#'). A fixed padding margin sized to the
   * step count is allocated up front so the tracked region always stays
   * large enough to contain the growing lit area without reallocation.
   * @param steps Number of enhancement iterations to run.
   * @returns The count of lit pixels in the final image.
   */
  private runSteps(steps: number): number {
    const pad = steps + 2;
    const width = this.initialGrid.width + 2 * pad;
    const height = this.initialGrid.height + 2 * pad;

    let current = new Uint8Array(width * height);
    let next = new Uint8Array(width * height);

    for (let row = 0; row < this.initialGrid.height; row++) {
      for (let col = 0; col < this.initialGrid.width; col++) {
        const destRow = row + pad;
        const destCol = col + pad;
        current[destRow * width + destCol] = this.initialGrid.data[row * this.initialGrid.width + col];
      }
    }

    let backgroundLit = 0;

    for (let step = 0; step < steps; step++) {
      for (let row = 0; row < height; row++) {
        for (let col = 0; col < width; col++) {
          let index = 0;

          for (let dRow = -1; dRow <= 1; dRow++) {
            for (let dCol = -1; dCol <= 1; dCol++) {
              const sourceRow = row + dRow;
              const sourceCol = col + dCol;
              let bit = backgroundLit;

              if (sourceRow >= 0 && sourceRow < height && sourceCol >= 0 && sourceCol < width) {
                bit = current[sourceRow * width + sourceCol];
              }

              index = (index << 1) | bit;
            }
          }

          next[row * width + col] = this.enhancementAlgorithm[index] === '#' ? 1 : 0;
        }
      }

      [current, next] = [next, current];
      backgroundLit = this.enhancementAlgorithm[backgroundLit ? 511 : 0] === '#' ? 1 : 0;
    }

    let litCount = 0;
    for (const pixel of current) {
      litCount += pixel;
    }

    return litCount;
  }
}
