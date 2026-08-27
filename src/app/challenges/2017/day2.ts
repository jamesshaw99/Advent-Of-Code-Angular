import { day } from '../../helpers/day';

export class year2017day2 extends day {
  override title = "Corruption Checksum";

  override part1(): string {
    const checksum = this.parseRows().reduce((sum, row) => sum + (Math.max(...row) - Math.min(...row)), 0);
    return `Checksum (sum of max minus min per row): ${checksum}`;
  }

  override part2(): string {
    const checksum = this.parseRows().reduce((sum, row) => sum + this.findEvenDivision(row), 0);
    return `Checksum (sum of evenly divisible quotients): ${checksum}`;
  }

  private parseRows(): number[][] {
    return this.input.map(line => line.trim().split(/\s+/).map(Number));
  }

  private findEvenDivision(row: number[]): number {
    for (let i = 0; i < row.length; i++) {
      for (let j = 0; j < row.length; j++) {
        if (i === j) continue;
        if (row[i] % row[j] === 0) {
          return row[i] / row[j];
        }
      }
    }
    return 0;
  }
}
