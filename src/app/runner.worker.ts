import { challengesByYear } from './helpers/challenge-definitions';
import { setMiningPorts } from './helpers/miningPortsRegistry';

addEventListener('message', async ({ data }) => {
  const { year, day, input, miningPorts } = data;

  try {
    const challenge = challengesByYear[year]?.[day];

    if (!challenge) {
      throw new Error(`Challenge for Year ${year}, Day ${day} not found.`);
    }

    setMiningPorts(miningPorts ?? null);
    const { part1, part2, timePart1, timePart2 } = await challenge.run(input);
    postMessage({ part1, part2, timePart1, timePart2 });
  }  catch (err: unknown) {
    if (err instanceof Error) {
      postMessage({ error: err.message, stack: err.stack });
    } else {
      postMessage({ error: 'An unknown error occurred in the worker' });
    }
  } finally {
    setMiningPorts(null);
  }
});
