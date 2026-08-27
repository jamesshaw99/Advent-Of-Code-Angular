import { day } from '../../helpers/day';
import { dijkstra, WeightedEdge } from '../../helpers/graphSearch';

type Tool = 'torch' | 'climbing' | 'neither';

interface State {
  x: number;
  y: number;
  tool: Tool;
}

const TOOLS_BY_REGION: Tool[][] = [
  ['torch', 'climbing'],
  ['climbing', 'neither'],
  ['torch', 'neither'],
];

export class year2018day22 extends day {
  override title = "Mode Maze";
  private depth = 0;
  private targetX = 0;
  private targetY = 0;
  private erosionCache = new Map<string, number>();

  override preChallenge(): void {
    this.depth = Number(this.input[0].replace('depth: ', ''));
    const [targetX, targetY] = this.input[1]
      .replace('target: ', '')
      .split(',')
      .map(Number);
    this.targetX = targetX;
    this.targetY = targetY;
    this.erosionCache = new Map();
  }

  override part1(): string {
    let totalRisk = 0;
    for (let y = 0; y <= this.targetY; y++) {
      for (let x = 0; x <= this.targetX; x++) {
        totalRisk += this.regionType(x, y);
      }
    }
    return `Total risk level: ${totalRisk}`;
  }

  override part2(): string {
    const key = (state: State): string => `${state.x},${state.y},${state.tool}`;
    const neighbors = (state: State): WeightedEdge<State>[] => {
      const edges: WeightedEdge<State>[] = [];
      const currentRegion = this.regionType(state.x, state.y);

      for (const tool of TOOLS_BY_REGION[currentRegion]) {
        if (tool !== state.tool) {
          edges.push({ node: { x: state.x, y: state.y, tool }, cost: 7 });
        }
      }

      const moves = [
        { x: state.x + 1, y: state.y },
        { x: state.x - 1, y: state.y },
        { x: state.x, y: state.y + 1 },
        { x: state.x, y: state.y - 1 },
      ];

      for (const move of moves) {
        if (move.x < 0 || move.y < 0) {
          continue;
        }
        const region = this.regionType(move.x, move.y);
        if (TOOLS_BY_REGION[region].includes(state.tool)) {
          edges.push({ node: { x: move.x, y: move.y, tool: state.tool }, cost: 1 });
        }
      }

      return edges;
    };

    const isEnd = (state: State): boolean =>
      state.x === this.targetX && state.y === this.targetY && state.tool === 'torch';

    const minutes = dijkstra<State>({ x: 0, y: 0, tool: 'torch' }, key, neighbors, isEnd);
    return `Fastest route: ${minutes} minutes`;
  }

  private regionType(x: number, y: number): number {
    return this.erosionLevel(x, y) % 3;
  }

  private erosionLevel(x: number, y: number): number {
    const cacheKey = `${x},${y}`;
    const cached = this.erosionCache.get(cacheKey);
    if (cached !== undefined) {
      return cached;
    }

    const geologicIndex = this.geologicIndex(x, y);
    const erosion = (geologicIndex + this.depth) % 20183;
    this.erosionCache.set(cacheKey, erosion);
    return erosion;
  }

  private geologicIndex(x: number, y: number): number {
    if (x === 0 && y === 0) {
      return 0;
    }
    if (x === this.targetX && y === this.targetY) {
      return 0;
    }
    if (y === 0) {
      return x * 16807;
    }
    if (x === 0) {
      return y * 48271;
    }
    return this.erosionLevel(x - 1, y) * this.erosionLevel(x, y - 1);
  }
}
