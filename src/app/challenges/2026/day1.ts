import { day } from '../../helpers/day';
import { countOccurrences } from '../../helpers/collections';

export class year2026day1 extends day {
  override title = 'Dusty Shed';
  ids: number[] = [];

  override preChallenge(): void {
    this.ids = this.input
      .map(line => line.trim())
      .filter(line => line.length > 0)
      .map(Number);
  }

  override part1(): string {
    const product = this.topN(countOccurrences(this.ids), 3)
      .reduce((acc, id) => acc * id, 1);

    return `Product of the three most common IDs is ${product}`;
  }

  override part2(): string {
    const product = this.bottomN(countOccurrences(this.ids), 3)
      .reduce((acc, id) => acc * id, 1);

    return `Product of the three least common IDs is ${product}`;
  }

  topN(counts: Map<number, number>, n: number): number[] {
    return [...counts.entries()]
      .sort(([idA, countA], [idB, countB]) => countB - countA || idA - idB)
      .slice(0, n)
      .map(([id]) => id);
  }

  bottomN(counts: Map<number, number>, n: number): number[] {
    return [...counts.entries()]
      .sort(([idA, countA], [idB, countB]) => countA - countB || idA - idB)
      .slice(0, n)
      .map(([id]) => id);
  }
}
