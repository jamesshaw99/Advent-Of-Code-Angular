import { day } from '../../helpers/day';
import { dijkstra } from '../../helpers/graphSearch';
import { gridNeighbors, parseDigitGrid } from '../../helpers/grid';

export class year2021day15 extends day {
  override title = "Chiton";
  private originalGrid: number[][] = [];

  override preChallenge(): void {
    this.originalGrid = parseDigitGrid(this.input);
  }

  override part1(): string {
    return `Lowest total risk: ${this.solve(1, 1)}`;
  }

  override part2(): string {
    return `Lowest total risk: ${this.solve(5, 5)}`;
  }

  private buildFlatGrid(tilesX: number, tilesY: number): { risk: Uint8Array; rows: number; cols: number } {
    const baseRows = this.originalGrid.length;
    const baseCols = this.originalGrid[0].length;
    const rows = baseRows * tilesY;
    const cols = baseCols * tilesX;
    const risk = new Uint8Array(rows * cols);

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const baseValue = this.originalGrid[row % baseRows][col % baseCols];
        const tileRow = Math.floor(row / baseRows);
        const tileCol = Math.floor(col / baseCols);
        const wrapped = ((baseValue - 1 + tileRow + tileCol) % 9) + 1;

        risk[row * cols + col] = wrapped;
      }
    }

    return { risk, rows, cols };
  }

  private solve(tilesX: number, tilesY: number): number {
    const { risk, rows, cols } = this.buildFlatGrid(tilesX, tilesY);

    return dijkstra<number>(
      0,
      (node) => String(node),
      (node) => {
        const row = Math.floor(node / cols);
        const col = node % cols;

        return gridNeighbors(row, col, rows, cols).map(([neighborRow, neighborCol]) => ({
          node: neighborRow * cols + neighborCol,
          cost: risk[neighborRow * cols + neighborCol],
        }));
      },
      (node) => node === rows * cols - 1
    );
  }
}
