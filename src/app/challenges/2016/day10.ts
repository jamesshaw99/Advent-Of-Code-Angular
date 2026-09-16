import { day } from '../../helpers/day';

interface BotTarget {
  type: 'bot' | 'output';
  id: number;
}

interface BotRule {
  low: BotTarget;
  high: BotTarget;
}

interface SimulationResult {
  outputs: Map<number, number>;
  comparingBot: number | null;
}

const WATCHED_LOW_VALUE = 17;
const WATCHED_HIGH_VALUE = 61;

export class year2016day10 extends day {
  override title = 'Balance Bots';

  override part1(): string {
    const { comparingBot } = this.simulate(WATCHED_LOW_VALUE, WATCHED_HIGH_VALUE);
    return `Bot comparing value-${WATCHED_LOW_VALUE} microchips with value-${WATCHED_HIGH_VALUE} microchips: ${comparingBot ?? 'not found'}`;
  }

  override part2(): string {
    const { outputs } = this.simulate();
    const product = (outputs.get(0) ?? 0) * (outputs.get(1) ?? 0) * (outputs.get(2) ?? 0);
    return `Product of outputs 0, 1, and 2: ${product}`;
  }

  simulate(watchLow?: number, watchHigh?: number): SimulationResult {
    const bots = new Map<number, number[]>();
    const rules = new Map<number, BotRule>();
    const outputs = new Map<number, number>();
    let comparingBot: number | null = null;

    for (const line of this.input) {
      const valueMatch = line.match(/^value (\d+) goes to bot (\d+)$/);
      const ruleMatch = line.match(/^bot (\d+) gives low to (bot|output) (\d+) and high to (bot|output) (\d+)$/);

      if (valueMatch) {
        const [, value, botId] = valueMatch.map(Number);
        addChip(bots, botId, value);
      } else if (ruleMatch) {
        rules.set(Number(ruleMatch[1]), {
          low: { type: ruleMatch[2] as 'bot' | 'output', id: Number(ruleMatch[3]) },
          high: { type: ruleMatch[4] as 'bot' | 'output', id: Number(ruleMatch[5]) },
        });
      }
    }

    let progressed = true;
    while (progressed) {
      progressed = false;

      for (const [botId, chips] of bots) {
        const rule = rules.get(botId);
        if (chips.length !== 2 || !rule) {
          continue;
        }

        const low = Math.min(...chips);
        const high = Math.max(...chips);

        if (low === watchLow && high === watchHigh) {
          comparingBot = botId;
        }

        bots.set(botId, []);
        deliver(bots, outputs, rule.low, low);
        deliver(bots, outputs, rule.high, high);
        progressed = true;
      }
    }

    return { outputs, comparingBot };
  }
}

function addChip(bots: Map<number, number[]>, botId: number, value: number): void {
  const chips = bots.get(botId) ?? [];
  chips.push(value);
  bots.set(botId, chips);
}

function deliver(bots: Map<number, number[]>, outputs: Map<number, number>, target: BotTarget, value: number): void {
  if (target.type === 'output') {
    outputs.set(target.id, value);
  } else {
    addChip(bots, target.id, value);
  }
}
