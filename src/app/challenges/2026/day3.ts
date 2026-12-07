import { day } from '../../helpers/day';
import { inBounds } from '../../helpers/grid';

export class year2026day3 extends day {
  override title = 'Foggy Forest';
  rows = 0;
  cols = 0;
  trees = new Uint8Array(0);

  override preChallenge(): void {
    const lines = this.input.map(line => line.trimEnd()).filter(line => line.length > 0);
    this.rows = lines.length;
    this.cols = Math.max(0, ...lines.map(line => line.length));
    this.trees = new Uint8Array(this.rows * this.cols);

    lines.forEach((line, row) => {
      for (let col = 0; col < line.length; col++) {
        if (line[col] === '#') {
          this.trees[row * this.cols + col] = 1;
        }
      }
    });
  }

  override part1(): string {
    return `The map contains ${this.countSquares()} squares`;
  }

  override part2(): string {
    return `The map contains ${this.countRotatedSquares()} squares at any rotation`;
  }

  isTree(row: number, col: number): boolean {
    return this.trees[row * this.cols + col] === 1;
  }

  isTreeInBounds(row: number, col: number): boolean {
    return inBounds(row, col, this.rows, this.cols) && this.isTree(row, col);
  }

  /**
   * Walking a square's corners in order gives four edge vectors, each the previous one turned
   * 90 degrees, and exactly one of them points right and not up (`dCol > 0`, `dRow >= 0`).
   * So every pair of trees joined by such a vector is taken as that one edge, and the square is
   * completed by turning the vector to find the other two corners. This counts each square
   * exactly once, in O(trees²).
   */
  countRotatedSquares(): number {
    const positions: [number, number][] = [];
    for (let row = 0; row < this.rows; row++) {
      for (let col = 0; col < this.cols; col++) {
        if (this.isTree(row, col)) {
          positions.push([row, col]);
        }
      }
    }

    let count = 0;
    for (const [row, col] of positions) {
      for (const [otherRow, otherCol] of positions) {
        const dRow = otherRow - row;
        const dCol = otherCol - col;
        if (dCol <= 0 || dRow < 0) {
          continue;
        }
        if (this.isTreeInBounds(otherRow + dCol, otherCol - dRow) && this.isTreeInBounds(row + dCol, col - dRow)) {
          count++;
        }
      }
    }

    return count;
  }

  countSquares(): number {
    let count = 0;

    for (let row = 0; row < this.rows; row++) {
      for (let col = 0; col < this.cols; col++) {
        if (!this.isTree(row, col)) {
          continue;
        }
        const maxSide = Math.min(this.rows - 1 - row, this.cols - 1 - col);
        for (let side = 1; side <= maxSide; side++) {
          if (this.isTree(row, col + side) && this.isTree(row + side, col) && this.isTree(row + side, col + side)) {
            count++;
          }
        }
      }
    }

    return count;
  }
}
