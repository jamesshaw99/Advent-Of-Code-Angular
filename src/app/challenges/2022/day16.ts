import { day } from "../../helpers/day";
import { bfs } from "../../helpers/graphSearch";

interface Valve {
    name: string;
    flowRate: number;
    tunnels: string[];
}

export class year2022day16 extends day {
  override title = "Proboscidea Volcanium";
    override part1(): string {
        const best = this.bestPressurePerValveSet(30);
        const max = Math.max(...best.values());

        return `Most pressure released: ${max}`;
    }

    override part2(): string {
        const best = Array.from(this.bestPressurePerValveSet(26).entries());
        let max = 0;

        for (const [maskA, pressureA] of best) {
            for (const [maskB, pressureB] of best) {
                if ((maskA & maskB) === 0) {
                    max = Math.max(max, pressureA + pressureB);
                }
            }
        }

        return `Most pressure released with an elephant's help: ${max}`;
    }

    /**
     * Explores every order of opening useful (flow-rate > 0) valves reachable within the time
     * budget, tracking the best total pressure achieved for each possible set of opened valves
     * (encoded as a bitmask). Part 1 reads the global best; part 2 combines the best disjoint
     * pairs of sets between two independent actors sharing the same map.
     * @param timeLimit Total minutes available to move and open valves.
     * @returns A map from opened-valve bitmask to the highest total pressure released using that set.
     */
    private bestPressurePerValveSet(timeLimit: number): Map<number, number> {
        const valves = this.parseValves();
        const usefulValves = valves.filter((valve) => valve.flowRate > 0);
        const valveIndex = new Map(usefulValves.map((valve, index) => [valve.name, index]));

        const distances = this.allPairsDistances(valves, ['AA', ...usefulValves.map((v) => v.name)]);
        const best = new Map<number, number>();

        const explore = (current: string, timeLeft: number, mask: number, pressure: number): void => {
            best.set(mask, Math.max(best.get(mask) ?? 0, pressure));

            for (const valve of usefulValves) {
                const bit = 1 << valveIndex.get(valve.name)!;
                if ((mask & bit) !== 0) {
                    continue;
                }

                const timeAfterOpening = timeLeft - distances.get(current)!.get(valve.name)! - 1;
                if (timeAfterOpening > 0) {
                    explore(valve.name, timeAfterOpening, mask | bit, pressure + timeAfterOpening * valve.flowRate);
                }
            }
        };

        explore('AA', timeLimit, 0, 0);
        return best;
    }

    private allPairsDistances(valves: Valve[], from: string[]): Map<string, Map<string, number>> {
        const tunnelsByName = new Map(valves.map((valve) => [valve.name, valve.tunnels]));
        const distances = new Map<string, Map<string, number>>();

        for (const start of from) {
            const result = bfs(
                start,
                (name) => name,
                (name) => tunnelsByName.get(name) ?? []
            );

            distances.set(start, new Map(Array.from(result.entries()).map(([name, { distance }]) => [name, distance])));
        }

        return distances;
    }

    private parseValves(): Valve[] {
        return this.input.map((line) => {
            const match = line.match(/Valve (\w+) has flow rate=(\d+); tunnels? leads? to valves? (.+)/)!;
            return {
                name: match[1],
                flowRate: Number(match[2]),
                tunnels: match[3].split(', '),
            };
        });
    }
}
