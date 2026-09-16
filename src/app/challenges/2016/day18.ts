import { day } from '../../helpers/day';

const PART1_ROW_COUNT = 40;
const PART2_ROW_COUNT = 400000;

function countSafeTiles(firstRow: string, rowCount: number): number {
  let row = Uint8Array.from(firstRow, char => (char === '^' ? 1 : 0));
  let safeCount = row.length - row.reduce((sum, trap) => sum + trap, 0);

  for (let r = 1; r < rowCount; r++) {
    const next = new Uint8Array(row.length);
    for (let i = 0; i < row.length; i++) {
      const left = i > 0 ? row[i - 1] : 0;
      const right = i < row.length - 1 ? row[i + 1] : 0;
      next[i] = left ^ right;
    }
    row = next;
    safeCount += row.length - row.reduce((sum, trap) => sum + trap, 0);
  }

  return safeCount;
}

export class year2016day18 extends day {
  override title = 'Like a Rogue';

  override part1(): string {
    return `Safe tiles in the first ${PART1_ROW_COUNT} rows: ${this.countSafeTiles(this.input[0], PART1_ROW_COUNT)}`;
  }

  override part2(): string {
    return `Safe tiles in the first ${PART2_ROW_COUNT} rows: ${this.countSafeTiles(this.input[0], PART2_ROW_COUNT)}`;
  }

  countSafeTiles(firstRow: string, rowCount: number): number {
    return countSafeTiles(firstRow, rowCount);
  }
}
