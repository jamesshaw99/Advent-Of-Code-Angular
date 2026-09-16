import { day } from '../../helpers/day';
import { md5 } from '../../helpers/md5';
import { createParallelMd5Miner, ParallelMd5Miner } from '../../helpers/parallelMd5Miner';

const KEY_RANK = 64;
const LOOKAHEAD = 1000;
const PART2_STRETCH_ROUNDS = 2016;
const INITIAL_BATCH_SIZE = 30_000;
const BATCH_GROWTH_FACTOR = 1.5;

function firstTripleChar(hash: string): string | null {
  for (let i = 0; i + 2 < hash.length; i++) {
    if (hash[i] === hash[i + 1] && hash[i] === hash[i + 2]) {
      return hash[i];
    }
  }
  return null;
}

function hasQuintuple(hash: string, char: string): boolean {
  return hash.includes(char.repeat(5));
}

export class year2016day14 extends day {
  override title = 'One-Time Pad';
  override usesParallelMining = true;

  override async part1(): Promise<string> {
    const index = await this.mineNthKeyIndex(this.input[0], KEY_RANK, 0);
    return `Index that produces the ${KEY_RANK}th one-time pad key: ${index}`;
  }

  override async part2(): Promise<string> {
    const index = await this.mineNthKeyIndex(this.input[0], KEY_RANK, PART2_STRETCH_ROUNDS);
    return `Index that produces the ${KEY_RANK}th key using key stretching: ${index}`;
  }

  private async mineNthKeyIndex(salt: string, keyRank: number, stretchRounds: number): Promise<number> {
    const miner = createParallelMd5Miner();
    if (miner) {
      return this.findNthKeyIndexInParallel(miner, salt, keyRank, stretchRounds);
    }
    return this.findNthKeyIndex(md5, salt, keyRank, stretchRounds);
  }

  /**
   * Mines the salt's hash sequence in growing batches computed across a Worker pool (see
   * {@link ParallelMd5Miner}) - each stretched hash costs `1 + stretchRounds` MD5 calls, so a
   * single thread tops out well under 10s for a real puzzle's ~25,000+ needed indices, while a
   * pool linearly divides that cost across cores. Once a batch is computed, the cheap
   * cache-only scan in {@link findNthKeyIndexBounded} is simply re-run over the whole cached
   * range (re-scanning cached entries costs nothing next to re-hashing them).
   *
   * The pool's ports are shared infrastructure owned by `RunnerService` for the whole
   * challenge run (this method is called once per part), which terminates the pool workers
   * itself once the challenge finishes.
   */
  private async findNthKeyIndexInParallel(miner: ParallelMd5Miner, salt: string, keyRank: number, stretchRounds: number): Promise<number> {
    const cache = new Map<number, string>();
    let cachedUpTo = 0;
    let batchSize = INITIAL_BATCH_SIZE;

    while (true) {
      const newHashes = await miner.computeRange(salt, cachedUpTo, cachedUpTo + batchSize, stretchRounds);
      newHashes.forEach((hash, index) => cache.set(index, hash));
      cachedUpTo += batchSize;

      const found = this.findNthKeyIndexBounded(cache, keyRank, cachedUpTo);
      if (found !== null) {
        return found;
      }

      batchSize = Math.ceil(batchSize * BATCH_GROWTH_FACTOR);
    }
  }

  /**
   * Cache-only variant of {@link findNthKeyIndex}: scans `[0, cachedUpTo)` using only
   * already-computed hashes, returning `null` (rather than computing on demand) as soon as it
   * would need an index at or beyond `cachedUpTo`, either for the current index or its
   * lookahead - signalling the caller to widen the batch and retry.
   */
  private findNthKeyIndexBounded(cache: Map<number, string>, keyRank: number, cachedUpTo: number): number | null {
    let keysFound = 0;

    for (let index = 0; index < cachedUpTo; index++) {
      const hash = cache.get(index)!;
      const tripleChar = firstTripleChar(hash);
      if (!tripleChar) {
        continue;
      }

      let isKey = false;
      for (let lookahead = 1; lookahead <= LOOKAHEAD; lookahead++) {
        const lookaheadIndex = index + lookahead;
        if (lookaheadIndex >= cachedUpTo) {
          return null;
        }
        if (hasQuintuple(cache.get(lookaheadIndex)!, tripleChar)) {
          isKey = true;
          break;
        }
      }

      if (isKey) {
        keysFound++;
        if (keysFound === keyRank) {
          return index;
        }
      }
    }

    return null;
  }

  hashAt(hash: (input: string) => string, salt: string, index: number, stretchRounds: number, cache: Map<number, string>): string {
    const cached = cache.get(index);
    if (cached) {
      return cached;
    }

    let digest = hash(salt + index);
    for (let round = 0; round < stretchRounds; round++) {
      digest = hash(digest);
    }

    cache.set(index, digest);
    return digest;
  }

  /**
   * Single-threaded reference implementation used as the fallback when Workers aren't
   * available (e.g. this repo's test environment), and directly by the unit tests.
   */
  findNthKeyIndex(hash: (input: string) => string, salt: string, keyRank: number, stretchRounds: number): number {
    const cache = new Map<number, string>();
    let keysFound = 0;
    let index = 0;

    while (true) {
      const digest = this.hashAt(hash, salt, index, stretchRounds, cache);
      const tripleChar = firstTripleChar(digest);

      if (tripleChar) {
        let isKey = false;
        for (let lookahead = 1; lookahead <= LOOKAHEAD; lookahead++) {
          if (hasQuintuple(this.hashAt(hash, salt, index + lookahead, stretchRounds, cache), tripleChar)) {
            isKey = true;
            break;
          }
        }

        if (isKey) {
          keysFound++;
          if (keysFound === keyRank) {
            return index;
          }
        }
      }

      index++;
    }
  }
}
