import { day } from '../../helpers/day';
import { inBounds } from '../../helpers/grid';
import { isPipe, PIPE_DIRECTIONS, pipeOpenings, pipeWithOpenings } from '../../helpers/pipes';

interface TraceState {
  edges: Int8Array;
  partner: Int32Array;
  open: number;
}

export class year2026day9 extends day {
  override title = 'Peaceful Parlor';
  readonly PRINT_TIMES: Readonly<Record<string, number>> = { '|': 2, '-': 3, F: 5, '7': 7, L: 11, J: 13 };
  readonly CONTRADICTION = 'The traces on this mainboard contradict each other';
  grid: string[] = [];

  override preChallenge(): void {
    this.grid = this.input.map(line => line.trim()).filter(line => line.length > 0);
  }

  override part1(): string {
    return `The partially-repaired mainboard takes ${this.printTime(this.deduce())} microseconds to print`;
  }

  override part2(): string {
    return `The fully-repaired mainboard takes ${this.printTime(this.repair())} microseconds to print`;
  }

  deduce(): string[] {
    return this.solve(false);
  }

  repair(): string[] {
    return this.solve(true);
  }

  printTime(board: string[]): number {
    let total = 0;
    board.forEach((row, r) => {
      [...row].forEach((tile, c) => {
        total += (this.PRINT_TIMES[tile] ?? 0) * (1 + r + 1000 * c);
      });
    });
    return total;
  }

  /**
   * Works out the shape of every trace tile it can.
   *
   * Every shared side between two trace tiles is an edge that is unknown, connected or cut. Known
   * traces fix their four edges up front; board edges and obstructions are always cut. Each tile
   * must have exactly two connected edges, so a tile with two connected edges has the rest cut, and
   * a tile with only two edges left uncut has both connected. Repeating that until nothing changes
   * finds every shape that can be deduced tile by tile.
   *
   * With `singleLoop`, two more things happen. First, connecting an edge may not close a loop until
   * every tile is on it: the far ends of each growing path are tracked, and the edge between them is
   * cut as soon as they become neighbours. Second, when no rule makes progress, an edge next to the
   * most constrained tile is tried both ways on a copy of the state, backtracking on a contradiction.
   */
  private solve(singleLoop: boolean): string[] {
    const height = this.grid.length;
    const width = this.grid[0]?.length ?? 0;
    const cellCount = height * width;
    const tileAt = (cell: number) => this.grid[Math.floor(cell / width)][cell % width];
    const traceCount = this.grid.join('').replace(/#/g, '').length;
    const edgesOf = this.edgeTable(height, width);
    const ends = (edge: number): [number, number] =>
      edge < cellCount ? [edge, edge + 1] : [edge - cellCount, edge - cellCount + width];

    const state: TraceState = {
      edges: new Int8Array(2 * cellCount).fill(-1),
      partner: Int32Array.from({ length: cellCount }, (_, cell) => cell),
      open: 0,
    };
    const pending: number[] = [];

    const assign = (target: TraceState, edge: number, value: 0 | 1): boolean => {
      const current = target.edges[edge];
      if (current !== -1) {
        return current === value;
      }
      target.edges[edge] = value;
      const [a, b] = ends(edge);
      pending.push(a, b);
      if (value === 0 || !singleLoop) {
        return true;
      }

      const endA = target.partner[a];
      const endB = target.partner[b];
      target.open++;
      if (endA === b) {
        return target.open === traceCount;
      }
      target.partner[endA] = endB;
      target.partner[endB] = endA;
      if (target.open < traceCount - 1) {
        const between = this.sharedEdge(endA, endB, edgesOf);
        if (between >= 0 && target.edges[between] === -1) {
          return assign(target, between, 0);
        }
      }
      return true;
    };

    const propagate = (target: TraceState): boolean => {
      while (pending.length > 0) {
        const cell = pending.pop()!;
        if (tileAt(cell) === '#') {
          continue;
        }
        const { connected, unknown } = this.countEdges(target, edgesOf[cell]);
        if (connected > 2 || connected + unknown < 2) {
          return false;
        }
        if (unknown > 0 && (connected === 2 || connected + unknown === 2)) {
          const value = connected === 2 ? 0 : 1;
          for (const edge of edgesOf[cell]) {
            if (edge >= 0 && target.edges[edge] === -1 && !assign(target, edge, value)) {
              return false;
            }
          }
        }
      }
      return true;
    };

    const unrecognised = [...this.grid.join('')].find(tile => tile !== '#' && tile !== '.' && !isPipe(tile));
    if (unrecognised !== undefined) {
      throw new Error(`Unrecognised tile: ${unrecognised}`);
    }

    for (let cell = 0; cell < cellCount; cell++) {
      const tile = tileAt(cell);
      const openings = pipeOpenings(tile);
      for (const [side, { bit }] of PIPE_DIRECTIONS.entries()) {
        const edge = edgesOf[cell][side];
        const wanted = isPipe(tile) ? ((openings & bit) !== 0 ? 1 : 0) : -1;
        const blocked = edge < 0 || ends(edge).some(end => tileAt(end) === '#');
        if (blocked && wanted === 1) {
          throw new Error(this.CONTRADICTION);
        }
        const value = blocked ? 0 : wanted;
        if (edge >= 0 && value !== -1 && !assign(state, edge, value)) {
          throw new Error(this.CONTRADICTION);
        }
      }
      pending.push(cell);
    }

    const search = (current: TraceState): TraceState | null => {
      if (!propagate(current)) {
        pending.length = 0;
        return null;
      }
      if (!singleLoop) {
        return current;
      }
      const choice = this.mostConstrainedEdge(current, edgesOf, tileAt);
      if (choice < 0) {
        return current.open === traceCount ? current : null;
      }
      for (const value of [1, 0] as const) {
        const attempt: TraceState = { edges: current.edges.slice(), partner: current.partner.slice(), open: current.open };
        if (assign(attempt, choice, value)) {
          const solved = search(attempt);
          if (solved) {
            return solved;
          }
        }
        pending.length = 0;
      }
      return null;
    };

    const solved = search(state);
    if (!solved) {
      throw new Error(this.CONTRADICTION);
    }

    return this.grid.map((row, r) =>
      [...row]
        .map((tile, c) => {
          if (tile === '#') {
            return '#';
          }
          const openings = edgesOf[r * width + c].reduce(
            (mask, edge, side) => (edge >= 0 && solved.edges[edge] === 1 ? mask | PIPE_DIRECTIONS[side].bit : mask),
            0
          );
          return pipeWithOpenings(openings) ?? '.';
        })
        .join('')
    );
  }

  private edgeTable(height: number, width: number): number[][] {
    const cellCount = height * width;
    const table: number[][] = [];
    for (let r = 0; r < height; r++) {
      for (let c = 0; c < width; c++) {
        table.push(
          PIPE_DIRECTIONS.map(({ dRow, dCol }) => {
            const nr = r + dRow;
            const nc = c + dCol;
            if (!inBounds(nr, nc, height, width)) {
              return -1;
            }
            const first = Math.min(r * width + c, nr * width + nc);
            return dRow === 0 ? first : cellCount + first;
          })
        );
      }
    }
    return table;
  }

  private countEdges(state: TraceState, edges: number[]): { connected: number; unknown: number } {
    let connected = 0;
    let unknown = 0;
    for (const edge of edges) {
      if (edge < 0) {
        continue;
      }
      if (state.edges[edge] === 1) {
        connected++;
      } else if (state.edges[edge] === -1) {
        unknown++;
      }
    }
    return { connected, unknown };
  }

  private sharedEdge(a: number, b: number, edgesOf: number[][]): number {
    for (const edge of edgesOf[a]) {
      if (edge >= 0 && edgesOf[b].includes(edge)) {
        return edge;
      }
    }
    return -1;
  }

  private mostConstrainedEdge(state: TraceState, edgesOf: number[][], tileAt: (cell: number) => string): number {
    let best = -1;
    let bestScore = Infinity;
    for (let cell = 0; cell < edgesOf.length; cell++) {
      if (tileAt(cell) === '#') {
        continue;
      }
      const { connected, unknown } = this.countEdges(state, edgesOf[cell]);
      if (unknown === 0) {
        continue;
      }
      const score = unknown * 2 - connected;
      if (score < bestScore) {
        bestScore = score;
        best = edgesOf[cell].find(edge => edge >= 0 && state.edges[edge] === -1)!;
      }
    }
    return best;
  }
}
