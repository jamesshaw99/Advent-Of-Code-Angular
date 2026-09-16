import { day } from '../../helpers/day';
import { bfs } from '../../helpers/graphSearch';
import { gridNeighbors, parseCharGrid } from '../../helpers/grid';

function* permutations<T>(items: T[]): Generator<T[]> {
  if (items.length <= 1) {
    yield items;
    return;
  }
  for (let i = 0; i < items.length; i++) {
    const rest = [...items.slice(0, i), ...items.slice(i + 1)];
    for (const permutation of permutations(rest)) {
      yield [items[i], ...permutation];
    }
  }
}

function buildDistanceMatrix(lines: string[]): number[][] {
  const grid = parseCharGrid(lines);
  const points = new Map<number, { row: number; col: number }>();

  grid.forEach((row, r) =>
    row.forEach((char, c) => {
      if (char !== '#' && char !== '.') {
        points.set(Number(char), { row: r, col: c });
      }
    })
  );

  const pointCount = points.size;
  const matrix = Array.from({ length: pointCount }, () => new Array<number>(pointCount).fill(0));

  for (let id = 0; id < pointCount; id++) {
    const start = points.get(id)!;
    const visited = bfs(
      start,
      p => `${p.row},${p.col}`,
      p => gridNeighbors(p.row, p.col, grid.length, grid[0].length).map(([row, col]) => ({ row, col })).filter(({ row, col }) => grid[row][col] !== '#')
    );

    for (const [otherId, position] of points) {
      matrix[id][otherId] = visited.get(`${position.row},${position.col}`)?.distance ?? Infinity;
    }
  }

  return matrix;
}

function shortestRouteLength(matrix: number[][], returnToStart: boolean): number {
  const others = Array.from({ length: matrix.length - 1 }, (_, i) => i + 1);
  let best = Infinity;

  for (const order of permutations(others)) {
    const route = [0, ...order, ...(returnToStart ? [0] : [])];
    let total = 0;
    for (let i = 0; i < route.length - 1; i++) {
      total += matrix[route[i]][route[i + 1]];
    }
    best = Math.min(best, total);
  }

  return best;
}

export class year2016day24 extends day {
  override title = 'Air Duct Spelunking';

  override part1(): string {
    const matrix = buildDistanceMatrix(this.input);
    return `Fewest steps to visit every point of interest: ${shortestRouteLength(matrix, false)}`;
  }

  override part2(): string {
    const matrix = buildDistanceMatrix(this.input);
    return `Fewest steps to visit every point of interest and return to 0: ${shortestRouteLength(matrix, true)}`;
  }
}
