import { Injectable, inject } from '@angular/core';
import { InputService } from './input.service';
import { firstValueFrom, ReplaySubject, Subject } from 'rxjs';
import { challengesByYear } from '../helpers/challenge-definitions';
import { day } from '../helpers/day';
import { RunnerResults } from '../models/RunnerResults';
import { YearInfo } from '../models/YearInfo';
import { ChallengeResult } from '../models/ChallengeResult';

@Injectable({
  providedIn: 'root',
})
export class RunnerService {
  private inputService = inject(InputService);

  challenges: Record<
    number,
    Record<
      number,
      {
        run: (input: string[]) => Promise<ChallengeResult>;
        usesParallelMining: boolean;
      }
    >
  > = {};

  constructor() {
    this.initializeChallenges(challengesByYear);
  }

  initializeChallenges(challengesByYear: Record<number, Record<number, day>>): void {
    for (const [year, daysForYear] of Object.entries(challengesByYear)) {
      const yearInt = Number(year);
      this.challenges[yearInt] = {};
      for (const [dayNum, instance] of Object.entries(daysForYear)) {
        this.challenges[yearInt][Number(dayNum)] = {
          run: (input: string[]) => instance.run(input),
          usesParallelMining: instance.usesParallelMining,
        };
      }
    }
  }

  /**
   * Spins up a pool of `md5-mining.worker.ts` instances for a challenge that opted in via
   * `day.usesParallelMining` (2016 days 5 and 14). These must be created here, from the main
   * thread: `new Worker(new URL(...))` doesn't resolve correctly in this project's dev build
   * when the calling code itself lives inside another worker's bundle (see `ParallelMd5Miner`).
   * Each pool worker gets one side of a `MessageChannel`; the other side is transferred into
   * the challenge's own worker alongside its input, so the challenge can talk to the pool
   * directly without going through the main thread again.
   */
  private createMiningPool(): { workers: Worker[]; ports: MessagePort[] } {
    const workerCount = Math.max(1, Math.min(8, navigator.hardwareConcurrency ?? 4));
    const workers: Worker[] = [];
    const ports: MessagePort[] = [];

    for (let i = 0; i < workerCount; i++) {
      const worker = new Worker(new URL('../md5-mining.worker.ts', import.meta.url));
      const channel = new MessageChannel();
      worker.postMessage({ port: channel.port1 }, [channel.port1]);
      workers.push(worker);
      ports.push(channel.port2);
    }

    return { workers, ports };
  }

  getYears(): YearInfo[] {
    return Object.entries(challengesByYear).map(([year, daysForYear]) => {
      const instances = Object.values(daysForYear);
      const stars = instances.reduce((count, instance) => {
        let overrides = 0;
        if (instance.part1 !== day.prototype.part1) overrides++;
        if (instance.part2 !== day.prototype.part2) overrides++;
        return count + overrides;
      }, 0);
      return { year: Number(year), days: instances.length, stars };
    });
  }

  /**
   * Uses a ReplaySubject rather than a plain Subject: since inputs are already fetched
   * by the time this returns, a day with no input throws synchronously (no network
   * round-trip left to await), so its error can be emitted before the caller subscribes.
   * Replaying guarantees that emission is never silently lost.
   */
  async runAllChallenges(year: number): Promise<Subject<RunnerResults>> {
    const days = Object.keys(this.challenges[year] || {}).map((day) =>
      parseInt(day, 10)
    );

    const inputsByDay = await firstValueFrom(this.inputService.loadAllInputs(year, days));

    const resultsSubject = new ReplaySubject<RunnerResults>();

    (async () => {
      const challengePromises = days.map(async (day) => {
        try {
          const input = inputsByDay[day];
          if (!input) {
            throw new Error('No input available');
          }
          const result = await this.runWorkerWithInput(year, day, input);
          resultsSubject.next({ day, ...result });
        } catch (error) {
          console.error(`Error running challenge for Day ${day}:`, error);
          resultsSubject.next({
            day,
            part1: `Error: ${error}`,
            part2: `Error: ${error}`,
            timePart1: 0,
            timePart2: 0,
          });
        }
      });

      await Promise.all(challengePromises);
      resultsSubject.complete();
    })();

    return resultsSubject;
  }

  async runChallenge(
    year: number,
    day: number,
    timeoutMs = 10000,
    signal?: AbortSignal
  ): Promise<ChallengeResult> {
    const challenge = this.challenges[year]?.[day];
    if (!challenge) {
      return {
        part1: `No challenge implemented for Day ${day} of ${year}`,
        part2: `No challenge implemented for Day ${day} of ${year}`,
        timePart1: 0,
        timePart2: 0,
      };
    }

    return new Promise((resolve, reject) => {
      const worker = new Worker(
        new URL('../runner.worker.ts', import.meta.url)
      );
      const miningPool = challenge.usesParallelMining ? this.createMiningPool() : null;
      let settled = false;

      const timer = setTimeout(() => {
        if (settled) return;
        settled = true;
        worker.terminate();
        miningPool?.workers.forEach(w => w.terminate());
        reject(`Day ${day} of ${year} timed out after ${timeoutMs}ms`);
      }, timeoutMs);

      const finish = (fn: () => void) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        signal?.removeEventListener('abort', onAbort);
        fn();
        worker.terminate();
        miningPool?.workers.forEach(w => w.terminate());
      };

      const onAbort = () => finish(() => reject(`Day ${day} of ${year} was cancelled`));
      signal?.addEventListener('abort', onAbort);

      worker.onmessage = ({ data }) => {
        finish(() => {
          if (!data.error) {
            resolve(data);
            return;
          }
          const error = new Error(data.error);
          error.stack = data.stack ?? error.stack;
          reject(error);
        });
      };
      worker.onerror = (err) => {
        finish(() => reject(err));
      };
      this.inputService.loadInput(year, day).subscribe({
        next: (input) => {
          const ports = miningPool?.ports ?? [];
          worker.postMessage({ year, day, input, miningPorts: ports }, ports);
        },
        error: (err) => {
          finish(() => reject(`Input loading failed: ${err}`));
        },
      });
    });
  }

  private runWorkerWithInput(
    year: number,
    day: number,
    input: string[],
    timeoutMs = 10000
  ): Promise<ChallengeResult> {
    const challenge = this.challenges[year]?.[day];

    return new Promise((resolve, reject) => {
      const worker = new Worker(
        new URL('../runner.worker.ts', import.meta.url)
      );
      const miningPool = challenge?.usesParallelMining ? this.createMiningPool() : null;
      let settled = false;

      const timer = setTimeout(() => {
        if (settled) return;
        settled = true;
        worker.terminate();
        miningPool?.workers.forEach(w => w.terminate());
        reject(`Day ${day} of ${year} timed out after ${timeoutMs}ms`);
      }, timeoutMs);

      const finish = (fn: () => void) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        fn();
        worker.terminate();
        miningPool?.workers.forEach(w => w.terminate());
      };

      worker.onmessage = ({ data }) => {
        finish(() => {
          if (!data.error) {
            resolve(data);
            return;
          }
          const error = new Error(data.error);
          error.stack = data.stack ?? error.stack;
          reject(error);
        });
      };
      worker.onerror = (err) => {
        finish(() => reject(err));
      };
      const ports = miningPool?.ports ?? [];
      worker.postMessage({ year, day, input, miningPorts: ports }, ports);
    });
  }
}
