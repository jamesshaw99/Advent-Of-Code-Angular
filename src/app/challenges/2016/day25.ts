import { day } from '../../helpers/day';
import { parseAssembunny, runAssembunny } from '../../helpers/assembunny';

const OUTPUT_SAMPLE_SIZE = 40;

export class year2016day25 extends day {
  override title = 'Clock Signal';

  override part1(): string {
    return `Lowest positive initial value for register a that produces the clock signal: ${this.findLowestClockValue(this.input)}`;
  }

  override part2(): string {
    return 'Merry Christmas! Start the machine and push the big red button.';
  }

  findLowestClockValue(programLines: string[]): number {
    for (let candidate = 0; ; candidate++) {
      if (this.producesClockSignal(programLines, candidate)) {
        return candidate;
      }
    }
  }

  /**
   * Runs the program with `a = initialA` and checks whether its first `OUTPUT_SAMPLE_SIZE`
   * `out` values alternate 0,1,0,1,.... Stops as soon as a value breaks the pattern (via the
   * output callback throwing) rather than always running the full sample, since this is
   * evaluated once per brute-forced candidate value of `a`.
   */
  producesClockSignal(programLines: string[], initialA: number): boolean {
    const instructions = parseAssembunny(programLines);
    let outputCount = 0;

    try {
      runAssembunny(
        instructions,
        { a: initialA, b: 0, c: 0, d: 0 },
        value => {
          if (value !== outputCount % 2) {
            throw new Error('broken clock signal');
          }
          outputCount++;
        },
        OUTPUT_SAMPLE_SIZE
      );
    } catch {
      return false;
    }

    return outputCount === OUTPUT_SAMPLE_SIZE;
  }
}
