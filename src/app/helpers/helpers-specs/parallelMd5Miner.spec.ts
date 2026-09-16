import { Md5MiningTask } from '../../md5-mining.worker';
import { ParallelMd5Miner } from '../parallelMd5Miner';

interface FakePort {
  postMessage: (task: Md5MiningTask) => void;
  close: () => void;
  start: () => void;
  addEventListener: (type: string, listener: (event: unknown) => void) => void;
  removeEventListener: (type: string, listener: (event: unknown) => void) => void;
  lastTask?: Md5MiningTask;
  respond: (data: unknown) => void;
  fail: () => void;
}

function createFakePort(): FakePort {
  const listenersByType = new Map<string, ((event: unknown) => void)[]>();
  return {
    postMessage(task: Md5MiningTask) {
      this.lastTask = task;
    },
    close() {}, // eslint-disable-line @typescript-eslint/no-empty-function
    start() {}, // eslint-disable-line @typescript-eslint/no-empty-function
    addEventListener(type: string, listener: (event: unknown) => void) {
      const listeners = listenersByType.get(type) ?? [];
      listeners.push(listener);
      listenersByType.set(type, listeners);
    },
    removeEventListener(type: string, listener: (event: unknown) => void) {
      const listeners = listenersByType.get(type) ?? [];
      const index = listeners.indexOf(listener);
      if (index !== -1) {
        listeners.splice(index, 1);
      }
    },
    respond(data: unknown) {
      [...(listenersByType.get('message') ?? [])].forEach(listener => listener({ data }));
    },
    fail() {
      [...(listenersByType.get('messageerror') ?? [])].forEach(listener => listener({}));
    },
  };
}

describe('ParallelMd5Miner', () => {
  describe('findMatches', () => {
    it('splits the range across the available ports, sending each port its own chunk', async () => {
      // Arrange
      const ports = [createFakePort(), createFakePort()];
      const miner = new ParallelMd5Miner(ports as unknown as MessagePort[]);

      // Act
      const resultPromise = miner.findMatches('abc', 0, 10, '00000');
      ports[0].respond({ matches: [] });
      ports[1].respond({ matches: [] });
      await resultPromise;

      // Assert
      expect(ports[0].lastTask).toEqual({ mode: 'find-matches', prefix: 'abc', startIndex: 0, endIndex: 5, matchPrefix: '00000' });
      expect(ports[1].lastTask).toEqual({ mode: 'find-matches', prefix: 'abc', startIndex: 5, endIndex: 10, matchPrefix: '00000' });
    });

    it('merges matches from every port into ascending index order', async () => {
      // Arrange
      const ports = [createFakePort(), createFakePort()];
      const miner = new ParallelMd5Miner(ports as unknown as MessagePort[]);

      // Act
      const resultPromise = miner.findMatches('abc', 0, 10, '00000');
      ports[0].respond({ matches: [{ index: 3, hash: 'hash-a' }] });
      ports[1].respond({ matches: [{ index: 7, hash: 'hash-b' }, { index: 6, hash: 'hash-c' }] });
      const result = await resultPromise;

      // Assert
      expect(result).toEqual([
        { index: 3, hash: 'hash-a' },
        { index: 6, hash: 'hash-c' },
        { index: 7, hash: 'hash-b' },
      ]);
    });
  });

  describe('computeRange', () => {
    it('assembles a single index-to-hash map from every chunk, offsetting by each chunk start', async () => {
      // Arrange
      const ports = [createFakePort(), createFakePort()];
      const miner = new ParallelMd5Miner(ports as unknown as MessagePort[]);

      // Act
      const resultPromise = miner.computeRange('abc', 0, 4, 5);
      ports[0].respond({ hashes: ['h0', 'h1'] });
      ports[1].respond({ hashes: ['h2', 'h3'] });
      const result = await resultPromise;

      // Assert
      expect(result).toEqual(
        new Map([
          [0, 'h0'],
          [1, 'h1'],
          [2, 'h2'],
          [3, 'h3'],
        ])
      );
      expect(ports[0].lastTask).toEqual({ mode: 'compute-range', prefix: 'abc', startIndex: 0, endIndex: 2, stretchRounds: 5 });
      expect(ports[1].lastTask).toEqual({ mode: 'compute-range', prefix: 'abc', startIndex: 2, endIndex: 4, stretchRounds: 5 });
    });
  });

  describe('error handling', () => {
    it('rejects the pending task when a port reports a messageerror instead of hanging forever', async () => {
      // Arrange
      const ports = [createFakePort()];
      const miner = new ParallelMd5Miner(ports as unknown as MessagePort[]);

      // Act
      const resultPromise = miner.findMatches('abc', 0, 5, '00000');
      ports[0].fail();

      // Assert
      await expect(resultPromise).rejects.toThrow('Mining worker sent an unreadable message');
    });
  });
});
