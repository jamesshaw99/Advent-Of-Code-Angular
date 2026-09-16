
export class day {
  input: string[] = [];
  title = '';

  /**
   * Set by a challenge that wants a pool of `md5-mining.worker.ts` ports available via
   * {@link import('./miningPortsRegistry').getMiningPorts} while it runs (see
   * `ParallelMd5Miner`). `RunnerService` reads this before dispatching the challenge to decide
   * whether to spin up the pool.
   */
  usesParallelMining = false;

  async run(input: string[]): Promise<{ part1: string; part2: string; timePart1: number; timePart2: number }> {
    this.input = input;
    this.preChallenge();

    const startPart1 = performance.now();
    const part1Result = await this.part1();
    const endPart1 = performance.now();

    const startPart2 = performance.now();
    const part2Result = await this.part2();
    const endPart2 = performance.now();

    return {
      part1: part1Result,
      part2: part2Result,
      timePart1: +(endPart1 - startPart1).toFixed(2),
      timePart2: +(endPart2 - startPart2).toFixed(2),
    };
  }

  preChallenge() {} // eslint-disable-line @typescript-eslint/no-empty-function

  part1(): string | Promise<string> {
    return 'not implemented';
  }

  part2(): string | Promise<string> {
    return 'not implemented';
  }
}
