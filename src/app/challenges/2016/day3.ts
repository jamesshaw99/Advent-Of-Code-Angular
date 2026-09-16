import { day } from '../../helpers/day';

function isValidTriangle(a: number, b: number, c: number): boolean {
  return a + b > c && a + c > b && b + c > a;
}

export class year2016day3 extends day {
  override title = 'Squares With Three Sides';

  override part1(): string {
    const triangles = this.input.map(line => line.trim().split(/\s+/).map(Number));
    const validCount = triangles.filter(([a, b, c]) => isValidTriangle(a, b, c)).length;
    return `Possible triangles by row: ${validCount}`;
  }

  override part2(): string {
    const rows = this.input.map(line => line.trim().split(/\s+/).map(Number));
    let validCount = 0;

    for (let i = 0; i < rows.length; i += 3) {
      for (let col = 0; col < 3; col++) {
        if (isValidTriangle(rows[i][col], rows[i + 1][col], rows[i + 2][col])) {
          validCount++;
        }
      }
    }

    return `Possible triangles by column: ${validCount}`;
  }
}
