import { day } from "../../helpers/day";

const DIRECTIONS: [number, number][] = [[-1, 0], [1, 0], [0, -1], [0, 1]];
const SLOPE_DIRECTION: Record<string, [number, number]> = {
    '^': [-1, 0], v: [1, 0], '<': [0, -1], '>': [0, 1],
};

interface Edge {
    to: string;
    distance: number;
}

export class year2023day23 extends day {
  override title = "A Long Walk";
    override part1(): string {
        return `Longest hike: ${this.findLongestHike(true)}`;
    }

    override part2(): string {
        return `Longest hike: ${this.findLongestHike(false)}`;
    }

    private findLongestHike(respectSlopes: boolean): number {
        const grid = this.buildGrid();
        const startCol = grid[0].indexOf('.');
        const endCol = grid[grid.length - 1].indexOf('.');
        const start = `0,${startCol}`;
        const end = `${grid.length - 1},${endCol}`;

        const graph = this.buildJunctionGraph(grid, start, end, respectSlopes);
        return this.longestPath(graph, start, end, new Set([start]), 0) ?? 0;
    }

    private longestPath(graph: Map<string, Edge[]>, current: string, end: string, visited: Set<string>, distance: number): number | undefined {
        if (current === end) return distance;

        let best: number | undefined;
        for (const edge of graph.get(current) ?? []) {
            if (visited.has(edge.to)) continue;
            visited.add(edge.to);
            const result = this.longestPath(graph, edge.to, end, visited, distance + edge.distance);
            visited.delete(edge.to);
            if (result !== undefined && (best === undefined || result > best)) best = result;
        }

        return best;
    }

    /**
     * Compresses the grid into a sparse graph over junction tiles (the start, the end, and any
     * tile with 3+ passable neighbors), where each edge's weight is the number of steps along the
     * single corridor connecting two junctions. When `respectSlopes` is true, a walk may only
     * leave a slope tile in the direction it points, producing one-way edges for corridors guarded
     * by a slope; otherwise slopes are treated as plain path tiles.
     * @param grid the trail map
     * @param start the starting junction key
     * @param end the ending junction key
     * @param respectSlopes whether slope tiles restrict movement direction
     * @returns an adjacency list from junction key to its weighted edges
     */
    private buildJunctionGraph(grid: string[][], start: string, end: string, respectSlopes: boolean): Map<string, Edge[]> {
        const isJunction = (row: number, col: number): boolean => {
            const key = `${row},${col}`;
            if (key === start || key === end) return true;
            return this.passableNeighbors(grid, row, col).length >= 3;
        };

        const graph = new Map<string, Edge[]>();

        for (let row = 0; row < grid.length; row++) {
            for (let col = 0; col < grid[0].length; col++) {
                if (grid[row][col] === '#' || !isJunction(row, col)) continue;
                const fromKey = `${row},${col}`;
                graph.set(fromKey, this.walkFromJunction(grid, row, col, isJunction, respectSlopes));
            }
        }

        return graph;
    }

    private walkFromJunction(
        grid: string[][],
        startRow: number,
        startCol: number,
        isJunction: (row: number, col: number) => boolean,
        respectSlopes: boolean
    ): Edge[] {
        const edges: Edge[] = [];

        for (const [dRow, dCol] of this.stepDirections(grid, startRow, startCol, respectSlopes)) {
            let prevRow = startRow;
            let prevCol = startCol;
            let row = startRow + dRow;
            let col = startCol + dCol;
            let distance = 1;

            while (!isJunction(row, col)) {
                const next = this.stepDirections(grid, row, col, respectSlopes)
                    .map(([nr, nc]) => [row + nr, col + nc])
                    .find(([nr, nc]) => !(nr === prevRow && nc === prevCol));

                if (!next) break;
                prevRow = row;
                prevCol = col;
                [row, col] = next;
                distance++;
            }

            if (isJunction(row, col)) {
                edges.push({ to: `${row},${col}`, distance });
            }
        }

        return edges;
    }

    private stepDirections(grid: string[][], row: number, col: number, respectSlopes: boolean): [number, number][] {
        const tile = grid[row][col];
        if (respectSlopes && tile in SLOPE_DIRECTION) {
            return [SLOPE_DIRECTION[tile]];
        }
        return DIRECTIONS.filter(([dRow, dCol]) => this.isPassable(grid, row + dRow, col + dCol));
    }

    private passableNeighbors(grid: string[][], row: number, col: number): [number, number][] {
        return DIRECTIONS.filter(([dRow, dCol]) => this.isPassable(grid, row + dRow, col + dCol));
    }

    private isPassable(grid: string[][], row: number, col: number): boolean {
        return row >= 0 && row < grid.length && col >= 0 && col < grid[0].length && grid[row][col] !== '#';
    }

    private buildGrid(): string[][] {
        return this.input.map(line => line.split(''));
    }
}
