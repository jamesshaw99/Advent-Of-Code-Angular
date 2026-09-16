/**
 * Holds the `MessagePort`s handed into a running challenge's worker by `RunnerService`, one
 * per `md5-mining.worker.ts` pool worker it spun up on the main thread (see
 * `runner.worker.ts` and `ParallelMd5Miner`). Module-level state, not a class, since it's set
 * once by `runner.worker.ts`'s message handler before `challenge.run()` and read by whichever
 * challenge needs it - there's only ever one challenge running per worker at a time.
 */
let currentPorts: MessagePort[] | null = null;

export function setMiningPorts(ports: MessagePort[] | null): void {
  currentPorts = ports;
}

export function getMiningPorts(): MessagePort[] | null {
  return currentPorts;
}
