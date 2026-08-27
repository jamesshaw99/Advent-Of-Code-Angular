import { day } from '../../helpers/day';
import { fullKnotHash, knotHashRound } from '../../helpers/knotHash';

export class year2017day10 extends day {
  override title = "Knot Hash";

  override part1(): string {
    return `Product of the first two numbers after one round: ${this.computeRoundProduct(256)}`;
  }

  override part2(): string {
    return `Knot hash: ${fullKnotHash(this.input[0])}`;
  }

  public computeRoundProduct(listSize: number): number {
    const lengths = this.input[0].split(',').map(Number);
    const list = Array.from({ length: listSize }, (_, i) => i);
    const result = knotHashRound(lengths, list, 0, 0);
    return result.list[0] * result.list[1];
  }
}
