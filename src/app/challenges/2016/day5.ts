import { day } from '../../helpers/day';
import { md5 } from '../../helpers/md5';
import { createParallelMd5Miner, ParallelMd5Miner } from '../../helpers/parallelMd5Miner';

interface MinedPasswords {
  part1: string;
  part2: string;
}

const MATCH_PREFIX = '00000';
const INITIAL_BATCH_SIZE = 6_000_000;
const BATCH_GROWTH_FACTOR = 1.5;

export class year2016day5 extends day {
  override title = 'How About a Nice Game of Chess';
  override usesParallelMining = true;

  private cachedPasswords: MinedPasswords | null = null;

  override async part1(): Promise<string> {
    return `Password: ${(await this.minePasswords()).part1}`;
  }

  override async part2(): Promise<string> {
    return `Password: ${(await this.minePasswords()).part2}`;
  }

  private async minePasswords(): Promise<MinedPasswords> {
    if (this.cachedPasswords) {
      return this.cachedPasswords;
    }

    const doorId = this.input[0];
    const miner = createParallelMd5Miner();
    this.cachedPasswords = miner
      ? await this.minePasswordsInParallel(miner, doorId)
      : this.minePasswordsSequentially(doorId);

    return this.cachedPasswords;
  }

  /**
   * Mines both passwords from a single, growing series of parallel batches: a batch of
   * candidate indices is split across a Worker pool (see {@link ParallelMd5Miner}) to find
   * every "00000"-prefixed hash in it, and batches keep growing until part 2's password (the
   * slower of the two to complete, since some matches are discarded for having an
   * out-of-range or already-filled position) is fully assembled.
   *
   * The pool's ports are shared infrastructure owned by `RunnerService` for the whole
   * challenge run, which terminates the pool workers itself once the challenge finishes.
   */
  private async minePasswordsInParallel(miner: ParallelMd5Miner, doorId: string): Promise<MinedPasswords> {
    let part1 = '';
    const part2Chars: (string | null)[] = new Array(8).fill(null);
    let part2FilledCount = 0;
    let rangeStart = 0;
    let batchSize = INITIAL_BATCH_SIZE;

    while (part2FilledCount < 8) {
      const rangeEnd = rangeStart + batchSize;
      const matches = await miner.findMatches(doorId, rangeStart, rangeEnd, MATCH_PREFIX);

      for (const match of matches) {
        if (part1.length < 8) {
          part1 += match.hash[5];
        }

        const position = Number(match.hash[5]);
        if (position < 8 && part2Chars[position] === null) {
          part2Chars[position] = match.hash[6];
          part2FilledCount++;
        }
      }

      rangeStart = rangeEnd;
      batchSize = Math.ceil(batchSize * BATCH_GROWTH_FACTOR);
    }

    return { part1, part2: part2Chars.join('') };
  }

  /**
   * Single-threaded fallback used when Workers aren't available (e.g. this repo's test
   * environment). Mines both passwords from one sequential scan, same as the parallel path.
   */
  private minePasswordsSequentially(doorId: string): MinedPasswords {
    let part1 = '';
    const part2Chars: (string | null)[] = new Array(8).fill(null);
    let part2FilledCount = 0;
    let index = 0;

    while (part2FilledCount < 8) {
      const match = this.findNextMatch(doorId, index);

      if (part1.length < 8) {
        part1 += match.hash[5];
      }

      const position = Number(match.hash[5]);
      if (position < 8 && part2Chars[position] === null) {
        part2Chars[position] = match.hash[6];
        part2FilledCount++;
      }

      index = match.index + 1;
    }

    return { part1, part2: part2Chars.join('') };
  }

  private findNextMatch(doorId: string, startIndex: number): { hash: string; index: number } {
    let index = startIndex;
    while (true) {
      const hash = md5(doorId + index);
      if (hash.startsWith(MATCH_PREFIX)) {
        return { hash, index };
      }
      index++;
    }
  }
}
