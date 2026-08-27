import { day } from "../../helpers/day";
import { dijkstra, WeightedEdge } from "../../helpers/graphSearch";

interface CrucibleState {
    row: number;
    col: number;
    dir: number;
    steps: number;
}

const DIRECTIONS = [[-1, 0], [1, 0], [0, -1], [0, 1]];

export class year2023day17 extends day {
  override title = "Clumsy Crucible";
    override part1(): string {
        return `Least heat loss: ${this.findLeastHeatLoss(1, 3)}`;
    }

    override part2(): string {
        return `Least heat loss: ${this.findLeastHeatLoss(4, 10)}`;
    }

    /**
     * Finds the minimum total heat loss from the top-left to the bottom-right block using
     * Dijkstra's algorithm over a state space of (row, col, current direction, consecutive
     * steps in that direction), enforcing that the crucible travels between minSteps and
     * maxSteps blocks in a straight line before it may turn or stop.
     * @param minSteps fewest consecutive blocks required before turning or stopping
     * @param maxSteps most consecutive blocks allowed before a turn is forced
     * @returns the lowest total heat loss to reach the destination
     */
    private findLeastHeatLoss(minSteps: number, maxSteps: number): number {
        const grid = this.buildGrid();
        const lastRow = grid.length - 1;
        const lastCol = grid[0].length - 1;

        const start: CrucibleState = { row: 0, col: 0, dir: -1, steps: 0 };

        const neighbors = (state: CrucibleState): WeightedEdge<CrucibleState>[] => {
            const edges: WeightedEdge<CrucibleState>[] = [];

            for (let dir = 0; dir < DIRECTIONS.length; dir++) {
                if (state.dir !== -1) {
                    const isReverse = DIRECTIONS[dir][0] === -DIRECTIONS[state.dir][0] && DIRECTIONS[dir][1] === -DIRECTIONS[state.dir][1];
                    if (isReverse) continue;

                    const isStraight = dir === state.dir;
                    if (isStraight && state.steps >= maxSteps) continue;
                    if (!isStraight && state.steps < minSteps) continue;
                }

                const nextRow = state.row + DIRECTIONS[dir][0];
                const nextCol = state.col + DIRECTIONS[dir][1];
                if (nextRow < 0 || nextRow > lastRow || nextCol < 0 || nextCol > lastCol) continue;

                const nextSteps = dir === state.dir ? state.steps + 1 : 1;
                edges.push({ node: { row: nextRow, col: nextCol, dir, steps: nextSteps }, cost: grid[nextRow][nextCol] });
            }

            return edges;
        };

        const key = (state: CrucibleState): string => `${state.row},${state.col},${state.dir},${state.steps}`;
        const isEnd = (state: CrucibleState): boolean =>
            state.row === lastRow && state.col === lastCol && state.steps >= minSteps;

        return dijkstra(start, key, neighbors, isEnd);
    }

    private buildGrid(): number[][] {
        return this.input.map(line => line.split('').map(Number));
    }
}
