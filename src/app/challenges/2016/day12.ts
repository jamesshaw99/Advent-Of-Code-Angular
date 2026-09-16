import { day } from '../../helpers/day';
import { parseAssembunny, runAssembunny } from '../../helpers/assembunny';

export class year2016day12 extends day {
  override title = "Leonardo's Monorail";

  override part1(): string {
    const registers = runAssembunny(parseAssembunny(this.input), { a: 0, b: 0, c: 0, d: 0 });
    return `Value left in register a: ${registers['a']}`;
  }

  override part2(): string {
    const registers = runAssembunny(parseAssembunny(this.input), { a: 0, b: 0, c: 1, d: 0 });
    return `Value left in register a with register c initialized to 1: ${registers['a']}`;
  }
}
