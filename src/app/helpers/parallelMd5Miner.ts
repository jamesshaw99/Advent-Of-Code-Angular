import { Md5MiningMatch, Md5MiningTask } from '../md5-mining.worker';
import { getMiningPorts } from './miningPortsRegistry';

/**
 * Distributes MD5 brute-force mining (2016 days 5 and 14's door-code/one-time-pad searches)
 * across a pool of `md5-mining.worker.ts` instances, since a single thread tops out around a
 * few million hashes/sec regardless of how the hash function itself is optimized - splitting
 * the index range across several workers gives a roughly linear speedup instead.
 *
 * The pool workers are created (and their ports handed in) by `RunnerService` on the main
 * thread before the challenge starts, not by this class - constructing a Worker from code that
 * itself runs inside another worker's bundle doesn't resolve correctly in this project's dev
 * build. This class only talks to the `MessagePort`s it's given, and deliberately has no
 * `terminate`/close method of its own: the ports are shared infrastructure owned by
 * `RunnerService` for the whole challenge run (a day's `part1()` and `part2()` each fetch the
 * same ports via `createParallelMd5Miner()`), so closing them here would break whichever part
 * runs next.
 */
export class ParallelMd5Miner {
  /**
   * Starts every port immediately: a `MessagePort` only dispatches queued messages to
   * `addEventListener('message', ...)` listeners once started, unlike the `onmessage =`
   * setter, which starts it implicitly. Without this, every reply from the pool would sit
   * undelivered and `runTask`'s promise would never resolve.
   */
  constructor(private readonly ports: MessagePort[]) {
    ports.forEach(port => port.start());
  }

  /**
   * Finds every hash in `[startIndex, endIndex)` starting with `matchPrefix`, returned in
   * ascending index order.
   */
  async findMatches(prefix: string, startIndex: number, endIndex: number, matchPrefix: string): Promise<Md5MiningMatch[]> {
    const chunks = this.splitRange(startIndex, endIndex);
    const results = await Promise.all(
      chunks.map(([chunkStart, chunkEnd], portIndex) =>
        this.runTask(this.ports[portIndex], {
          mode: 'find-matches',
          prefix,
          startIndex: chunkStart,
          endIndex: chunkEnd,
          matchPrefix,
        })
      )
    );

    return results.flatMap(result => (result.matches as Md5MiningMatch[]) ?? []).sort((a, b) => a.index - b.index);
  }

  /**
   * Computes the (optionally stretched) hash at every index in `[startIndex, endIndex)`,
   * returned as a map from index to hash.
   */
  async computeRange(prefix: string, startIndex: number, endIndex: number, stretchRounds: number): Promise<Map<number, string>> {
    const chunks = this.splitRange(startIndex, endIndex);
    const results = await Promise.all(
      chunks.map(([chunkStart, chunkEnd], portIndex) =>
        this.runTask(this.ports[portIndex], {
          mode: 'compute-range',
          prefix,
          startIndex: chunkStart,
          endIndex: chunkEnd,
          stretchRounds,
        })
      )
    );

    const hashesByIndex = new Map<number, string>();
    results.forEach((result, portIndex) => {
      const [chunkStart] = chunks[portIndex];
      (result.hashes as string[]).forEach((hash, offset) => hashesByIndex.set(chunkStart + offset, hash));
    });

    return hashesByIndex;
  }

  private splitRange(startIndex: number, endIndex: number): [number, number][] {
    const total = endIndex - startIndex;
    const chunkSize = Math.max(1, Math.ceil(total / this.ports.length));
    const chunks: [number, number][] = [];

    for (let chunkStart = startIndex; chunkStart < endIndex; chunkStart += chunkSize) {
      chunks.push([chunkStart, Math.min(endIndex, chunkStart + chunkSize)]);
    }

    return chunks;
  }

  /**
   * Also listens for `messageerror` (a reply that failed to structured-clone) so a broken pool
   * worker rejects immediately instead of leaving the promise pending until the challenge's
   * outer timeout eventually fires with a generic "timed out" error.
   */
  private runTask(port: MessagePort, task: Md5MiningTask): Promise<{ matches?: Md5MiningMatch[]; hashes?: string[] }> {
    return new Promise((resolve, reject) => {
      const cleanup = (): void => {
        port.removeEventListener('message', handleMessage);
        port.removeEventListener('messageerror', handleMessageError);
      };
      const handleMessage = (event: MessageEvent): void => {
        cleanup();
        resolve(event.data);
      };
      const handleMessageError = (): void => {
        cleanup();
        reject(new Error('Mining worker sent an unreadable message'));
      };
      port.addEventListener('message', handleMessage);
      port.addEventListener('messageerror', handleMessageError);
      port.postMessage(task);
    });
  }
}

export function createParallelMd5Miner(): ParallelMd5Miner | null {
  const ports = getMiningPorts();
  return ports && ports.length > 0 ? new ParallelMd5Miner(ports) : null;
}
