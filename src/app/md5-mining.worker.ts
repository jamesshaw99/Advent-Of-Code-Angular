import { md5 } from './helpers/md5';

export interface Md5MiningTask {
  mode: 'find-matches' | 'compute-range';
  prefix: string;
  startIndex: number;
  endIndex: number;
  matchPrefix?: string;
  stretchRounds?: number;
}

export interface Md5MiningMatch {
  index: number;
  hash: string;
}

interface Md5MiningInit {
  port: MessagePort;
}

function runTask(data: Md5MiningTask): { matches: Md5MiningMatch[] } | { hashes: string[] } {
  const { mode, prefix, startIndex, endIndex } = data;

  if (mode === 'find-matches') {
    const matchPrefix = data.matchPrefix ?? '';
    const matches: Md5MiningMatch[] = [];
    for (let index = startIndex; index < endIndex; index++) {
      const hash = md5(prefix + index);
      if (hash.startsWith(matchPrefix)) {
        matches.push({ index, hash });
      }
    }
    return { matches };
  }

  const stretchRounds = data.stretchRounds ?? 0;
  const hashes = new Array<string>(endIndex - startIndex);
  for (let index = startIndex; index < endIndex; index++) {
    let hash = md5(prefix + index);
    for (let round = 0; round < stretchRounds; round++) {
      hash = md5(hash);
    }
    hashes[index - startIndex] = hash;
  }
  return { hashes };
}

/**
 * This worker is always created from the main thread (see `RunnerService`), never from
 * another worker: Angular's dev-mode worker bundler doesn't correctly resolve a nested
 * `new Worker(new URL(...))` reference from code that itself lives inside another worker's
 * bundle. A challenge running inside `runner.worker.ts` reaches this worker indirectly, via a
 * `MessageChannel` port handed to it in the initial `postMessage` - so the first (and only)
 * message this worker itself receives is that port; every actual mining task after that
 * arrives on the port, not on this worker's own global scope.
 */
addEventListener('message', ({ data }: MessageEvent<Md5MiningInit>) => {
  const { port } = data;
  port.addEventListener('message', ({ data: task }: MessageEvent<Md5MiningTask>) => {
    port.postMessage(runTask(task));
  });
  port.start();
});
