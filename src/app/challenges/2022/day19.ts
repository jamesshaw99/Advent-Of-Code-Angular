import { day } from "../../helpers/day";

interface Blueprint {
    id: number;
    ore: { ore: number };
    clay: { ore: number };
    obsidian: { ore: number; clay: number };
    geode: { ore: number; obsidian: number };
}

export class year2022day19 extends day {
  override title = "Not Enough Minerals";
    override part1(): string {
        const blueprints = this.parseBlueprints();
        const sum = blueprints.reduce((acc, bp) => acc + bp.id * this.maxGeodes(bp, 24), 0);

        return `Sum of quality levels: ${sum}`;
    }

    override part2(): string {
        const blueprints = this.parseBlueprints().slice(0, 3);
        const product = blueprints.reduce((acc, bp) => acc * this.maxGeodes(bp, 32), 1);

        return `Product of max geodes: ${product}`;
    }

    /**
     * Depth-first search over every possible next robot to build, always taking a geode robot
     * the instant it's affordable (never worse than delaying it), capping how many of each other
     * robot type are worth building (never more per minute than the highest single-resource cost
     * across all robot recipes, since that's the most that could ever be spent), skipping the
     * "build nothing" branch whenever every other useful robot type was affordable (since only
     * one robot can be built per minute regardless, building the least of them now is never worse
     * than idling), and pruning any branch whose best-case remaining geode output can't beat the
     * best result found so far — using {@link boundGeodes}'s much tighter simulate-with-unlimited-ore
     * estimate rather than the loose "a geode robot every remaining minute" bound, since the naive
     * bound is far too permissive to keep real (as opposed to sample) blueprints fast.
     * @param blueprint The robot costs to plan around.
     * @param timeLimit Total minutes available.
     * @returns The most geodes that can be cracked open within the time limit.
     */
    private maxGeodes(blueprint: Blueprint, timeLimit: number): number {
        let best = 0;
        const maxOre = Math.max(blueprint.ore.ore, blueprint.clay.ore, blueprint.obsidian.ore, blueprint.geode.ore);
        const maxClay = blueprint.obsidian.clay;
        const maxObsidian = blueprint.geode.obsidian;

        const dfs = (
            time: number,
            ore: number,
            clay: number,
            obsidian: number,
            geode: number,
            oreRobots: number,
            clayRobots: number,
            obsidianRobots: number,
            geodeRobots: number
        ): void => {
            best = Math.max(best, geode + geodeRobots * time);
            if (time === 0) {
                return;
            }

            if (this.boundGeodes(blueprint, time, clay, obsidian, geode, clayRobots, obsidianRobots, geodeRobots) <= best) {
                return;
            }

            if (ore >= blueprint.geode.ore && obsidian >= blueprint.geode.obsidian) {
                dfs(
                    time - 1,
                    ore - blueprint.geode.ore + oreRobots,
                    clay + clayRobots,
                    obsidian - blueprint.geode.obsidian + obsidianRobots,
                    geode + geodeRobots,
                    oreRobots,
                    clayRobots,
                    obsidianRobots,
                    geodeRobots + 1
                );
                return;
            }

            const canBuildObsidian =
                obsidianRobots < maxObsidian && ore >= blueprint.obsidian.ore && clay >= blueprint.obsidian.clay;
            const canBuildClay = clayRobots < maxClay && ore >= blueprint.clay.ore;
            const canBuildOre = oreRobots < maxOre && ore >= blueprint.ore.ore;

            if (canBuildObsidian) {
                dfs(
                    time - 1,
                    ore - blueprint.obsidian.ore + oreRobots,
                    clay - blueprint.obsidian.clay + clayRobots,
                    obsidian + obsidianRobots,
                    geode + geodeRobots,
                    oreRobots,
                    clayRobots,
                    obsidianRobots + 1,
                    geodeRobots
                );
            }

            if (canBuildClay) {
                dfs(
                    time - 1,
                    ore - blueprint.clay.ore + oreRobots,
                    clay + clayRobots,
                    obsidian + obsidianRobots,
                    geode + geodeRobots,
                    oreRobots,
                    clayRobots + 1,
                    obsidianRobots,
                    geodeRobots
                );
            }

            if (canBuildOre) {
                dfs(
                    time - 1,
                    ore - blueprint.ore.ore + oreRobots,
                    clay + clayRobots,
                    obsidian + obsidianRobots,
                    geode + geodeRobots,
                    oreRobots + 1,
                    clayRobots,
                    obsidianRobots,
                    geodeRobots
                );
            }

            if (!(canBuildObsidian && canBuildClay && canBuildOre)) {
                dfs(
                    time - 1,
                    ore + oreRobots,
                    clay + clayRobots,
                    obsidian + obsidianRobots,
                    geode + geodeRobots,
                    oreRobots,
                    clayRobots,
                    obsidianRobots,
                    geodeRobots
                );
            }
        };

        dfs(timeLimit, 0, 0, 0, 0, 1, 0, 0, 0);
        return best;
    }

    /**
     * Upper-bounds the geodes reachable from a state by simulating the remaining minutes as if
     * ore were unlimited (so a clay robot can always be built), while still respecting the real
     * clay/obsidian costs for obsidian and geode robots. This is much tighter than assuming a
     * geode robot could be built every remaining minute, since it also accounts for how long the
     * obsidian supply chain actually takes to ramp up, which is what makes the search fast enough
     * for real (not just sample) blueprints.
     * @param blueprint The robot costs to plan around.
     * @param timeLeft Minutes remaining in the simulation.
     * @param clay Current clay stock.
     * @param obsidian Current obsidian stock.
     * @param geode Current geode stock.
     * @param clayRobots Current clay robot count.
     * @param obsidianRobots Current obsidian robot count.
     * @param geodeRobots Current geode robot count.
     * @returns An upper bound on the total geodes obtainable by the end of `timeLeft` minutes.
     */
    private boundGeodes(
        blueprint: Blueprint,
        timeLeft: number,
        clay: number,
        obsidian: number,
        geode: number,
        clayRobots: number,
        obsidianRobots: number,
        geodeRobots: number
    ): number {
        for (let t = 0; t < timeLeft; t++) {
            const canBuildObsidian = clay >= blueprint.obsidian.clay;
            const canBuildGeode = obsidian >= blueprint.geode.obsidian;

            clay += clayRobots;
            obsidian += obsidianRobots;
            geode += geodeRobots;
            clayRobots += 1;

            if (canBuildObsidian) {
                obsidianRobots += 1;
                clay -= blueprint.obsidian.clay;
            }
            if (canBuildGeode) {
                geodeRobots += 1;
                obsidian -= blueprint.geode.obsidian;
            }
        }

        return geode;
    }

    private parseBlueprints(): Blueprint[] {
        return this.input.map((line) => {
            const numbers = Array.from(line.match(/\d+/g)!).map(Number);
            const [id, oreOre, clayOre, obsidianOre, obsidianClay, geodeOre, geodeObsidian] = numbers;

            return {
                id,
                ore: { ore: oreOre },
                clay: { ore: clayOre },
                obsidian: { ore: obsidianOre, clay: obsidianClay },
                geode: { ore: geodeOre, obsidian: geodeObsidian },
            };
        });
    }
}
