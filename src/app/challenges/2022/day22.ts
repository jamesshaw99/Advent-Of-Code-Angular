import { day } from "../../helpers/day";
import { gcd } from "../../helpers/mathUtils";

type Facing = 'right' | 'down' | 'left' | 'up';
type Vector3 = readonly [number, number, number];
type Move = number | 'L' | 'R';

interface Orientation {
    out: Vector3;
    right: Vector3;
    down: Vector3;
}

interface FaceBlock {
    blockRow: number;
    blockCol: number;
}

interface Position {
    faceId: number;
    row: number;
    col: number;
    facing: Facing;
}

interface EdgeMatch {
    targetFaceId: number;
    targetEdge: Facing;
    sameOrder: boolean;
}

const DIRECTIONS: Record<Facing, [number, number]> = {
    right: [0, 1],
    left: [0, -1],
    up: [-1, 0],
    down: [1, 0],
};
const FACING_ORDER: Facing[] = ['right', 'down', 'left', 'up'];
const EDGE_DIRECTIONS: Facing[] = ['left', 'right', 'up', 'down'];

export class year2022day22 extends day {
  override title = "Monkey Map";
    override part1(): string {
        const { grid, moves } = this.parseInput();
        const finalPosition = this.walkFlat(grid, moves);

        return `Final password: ${this.password(finalPosition)}`;
    }

    override part2(): string {
        const { grid, moves } = this.parseInput();
        const finalPosition = this.walkCube(grid, moves);

        return `Final password: ${this.password(finalPosition)}`;
    }

    private password({ row, col, facing }: { row: number; col: number; facing: Facing }): number {
        return (row + 1) * 1000 + (col + 1) * 4 + FACING_ORDER.indexOf(facing);
    }

    private walkFlat(grid: string[], moves: Move[]): { row: number; col: number; facing: Facing } {
        const numRows = grid.length;
        const numCols = grid[0].length;
        const cellAt = (row: number, col: number): string => grid[row]?.[col] ?? ' ';

        let row = 0;
        let col = grid[0].indexOf('.');
        let facing: Facing = 'right';

        for (const move of moves) {
            if (move === 'L' || move === 'R') {
                facing = this.turn(facing, move);
                continue;
            }

            for (let step = 0; step < move; step++) {
                const [deltaRow, deltaCol] = DIRECTIONS[facing];
                let [nextRow, nextCol] = [row + deltaRow, col + deltaCol];

                if (cellAt(nextRow, nextCol) === ' ') {
                    [nextRow, nextCol] = [row, col];
                    while (true) {
                        const [candidateRow, candidateCol] = [
                            (nextRow - deltaRow + numRows) % numRows,
                            (nextCol - deltaCol + numCols) % numCols,
                        ];
                        if (cellAt(candidateRow, candidateCol) === ' ') {
                            break;
                        }
                        [nextRow, nextCol] = [candidateRow, candidateCol];
                    }
                }

                if (cellAt(nextRow, nextCol) === '#') {
                    break;
                }

                row = nextRow;
                col = nextCol;
            }
        }

        return { row, col, facing };
    }

    private walkCube(grid: string[], moves: Move[]): { row: number; col: number; facing: Facing } {
        const faceSize = gcd(grid.length, grid[0].length);
        const faces = this.findFaces(grid, faceSize);
        const wrap = this.buildCubeWrapTable(faces, faceSize);
        const cellAt = (faceId: number, row: number, col: number): string => {
            const { blockRow, blockCol } = faces[faceId];
            return grid[blockRow * faceSize + row]?.[blockCol * faceSize + col] ?? ' ';
        };

        let position: Position = { faceId: 0, row: 0, col: 0, facing: 'right' };

        for (const move of moves) {
            if (move === 'L' || move === 'R') {
                position = { ...position, facing: this.turn(position.facing, move) };
                continue;
            }

            for (let step = 0; step < move; step++) {
                const [deltaRow, deltaCol] = DIRECTIONS[position.facing];
                const inFaceRow = position.row + deltaRow;
                const inFaceCol = position.col + deltaCol;

                const next: Position =
                    inFaceRow < 0 || inFaceRow >= faceSize || inFaceCol < 0 || inFaceCol >= faceSize
                        ? wrap(position.faceId, position.row, position.col, position.facing)
                        : { faceId: position.faceId, row: inFaceRow, col: inFaceCol, facing: position.facing };

                if (cellAt(next.faceId, next.row, next.col) === '#') {
                    break;
                }

                position = next;
            }
        }

        const { blockRow, blockCol } = faces[position.faceId];
        return {
            row: blockRow * faceSize + position.row,
            col: blockCol * faceSize + position.col,
            facing: position.facing,
        };
    }

    private turn(facing: Facing, rotation: 'L' | 'R'): Facing {
        const index = FACING_ORDER.indexOf(facing);
        return rotation === 'R' ? FACING_ORDER[(index + 1) % 4] : FACING_ORDER[(index + 3) % 4];
    }

    private findFaces(grid: string[], faceSize: number): FaceBlock[] {
        const blockRows = grid.length / faceSize;
        const blockCols = grid[0].length / faceSize;
        const faces: FaceBlock[] = [];

        for (let blockRow = 0; blockRow < blockRows; blockRow++) {
            for (let blockCol = 0; blockCol < blockCols; blockCol++) {
                if ((grid[blockRow * faceSize]?.[blockCol * faceSize] ?? ' ') !== ' ') {
                    faces.push({ blockRow, blockCol });
                }
            }
        }

        return faces;
    }

    /**
     * Folds the flat net into a cube by walking its faces via BFS and, at each step, rotating
     * the previous face's (outward normal, local +col, local +row) frame by 90 degrees around
     * the shared edge's axis. The resulting per-face orientation lets every edge — including
     * ones with no direct neighbor in the flat net — be matched to its true physical neighbor
     * purely by comparing the 3D positions of each edge's endpoints, so no particular net
     * layout needs to be special-cased.
     * @param faces The occupied faces, in flat-net block coordinates.
     * @param faceSize Width/height of a face in cells.
     * @returns A function mapping (face, row, col, facing) to where stepping off that edge lands.
     */
    private buildCubeWrapTable(
        faces: FaceBlock[],
        faceSize: number
    ): (faceId: number, row: number, col: number, facing: Facing) => Position {
        const faceIndex = new Map(faces.map((f, i) => [`${f.blockRow},${f.blockCol}`, i]));
        const orientations = this.assignOrientations(faces, faceIndex);

        const corner = (faceId: number, i: number, j: number): Vector3 => {
            const o = orientations[faceId];
            return [0, 1, 2].map(
                (axis) => o.out[axis] * faceSize + o.right[axis] * (2 * j - faceSize) + o.down[axis] * (2 * i - faceSize)
            ) as unknown as Vector3;
        };
        const key = (v: Vector3): string => v.join(',');
        const edgeCorners = (faceId: number, edge: Facing): [Vector3, Vector3] => {
            switch (edge) {
                case 'right': return [corner(faceId, 0, faceSize), corner(faceId, faceSize, faceSize)];
                case 'left': return [corner(faceId, 0, 0), corner(faceId, faceSize, 0)];
                case 'up': return [corner(faceId, 0, 0), corner(faceId, 0, faceSize)];
                case 'down': return [corner(faceId, faceSize, 0), corner(faceId, faceSize, faceSize)];
            }
        };

        const wrapTable = new Map<string, EdgeMatch>();

        for (let faceId = 0; faceId < faces.length; faceId++) {
            for (const edge of EDGE_DIRECTIONS) {
                const [start, end] = edgeCorners(faceId, edge);
                const startKey = key(start);
                const targetKeys = new Set([startKey, key(end)]);

                let match: EdgeMatch | undefined;
                for (let otherId = 0; otherId < faces.length && !match; otherId++) {
                    if (otherId === faceId) {
                        continue;
                    }
                    for (const otherEdge of EDGE_DIRECTIONS) {
                        const [otherStart, otherEnd] = edgeCorners(otherId, otherEdge);
                        if (targetKeys.has(key(otherStart)) && targetKeys.has(key(otherEnd))) {
                            match = { targetFaceId: otherId, targetEdge: otherEdge, sameOrder: key(otherStart) === startKey };
                            break;
                        }
                    }
                }

                wrapTable.set(`${faceId},${edge}`, match!);
            }
        }

        return (faceId, row, col, facing) => {
            const { targetFaceId, targetEdge, sameOrder } = wrapTable.get(`${faceId},${facing}`)!;
            const param = facing === 'left' || facing === 'right' ? row : col;
            const t = sameOrder ? param : faceSize - 1 - param;

            switch (targetEdge) {
                case 'left': return { faceId: targetFaceId, row: t, col: 0, facing: 'right' };
                case 'right': return { faceId: targetFaceId, row: t, col: faceSize - 1, facing: 'left' };
                case 'up': return { faceId: targetFaceId, row: 0, col: t, facing: 'down' };
                case 'down': return { faceId: targetFaceId, row: faceSize - 1, col: t, facing: 'up' };
            }
        };
    }

    private assignOrientations(faces: FaceBlock[], faceIndex: Map<string, number>): Orientation[] {
        const crossRight = (o: Orientation): Orientation => ({ out: o.right, right: this.negate(o.out), down: o.down });
        const crossLeft = (o: Orientation): Orientation => ({ out: this.negate(o.right), right: o.out, down: o.down });
        const crossDown = (o: Orientation): Orientation => ({ out: o.down, down: this.negate(o.out), right: o.right });
        const crossUp = (o: Orientation): Orientation => ({ out: this.negate(o.down), down: o.out, right: o.right });

        const orientations: Orientation[] = new Array(faces.length);
        orientations[0] = { out: [0, 0, 1], right: [1, 0, 0], down: [0, 1, 0] };

        const queue = [0];
        let head = 0;
        while (head < queue.length) {
            const id = queue[head++];
            const { blockRow, blockCol } = faces[id];
            const neighbors: [number, number, (o: Orientation) => Orientation][] = [
                [blockRow, blockCol + 1, crossRight],
                [blockRow, blockCol - 1, crossLeft],
                [blockRow + 1, blockCol, crossDown],
                [blockRow - 1, blockCol, crossUp],
            ];

            for (const [row, col, transform] of neighbors) {
                const neighborId = faceIndex.get(`${row},${col}`);
                if (neighborId !== undefined && !orientations[neighborId]) {
                    orientations[neighborId] = transform(orientations[id]);
                    queue.push(neighborId);
                }
            }
        }

        return orientations;
    }

    private negate(v: Vector3): Vector3 {
        return [-v[0], -v[1], -v[2]];
    }

    private parseMoves(path: string): Move[] {
        const moves: Move[] = [];
        let current = '';

        for (const char of path) {
            if (char === 'L' || char === 'R') {
                if (current) {
                    moves.push(Number(current));
                    current = '';
                }
                moves.push(char);
            } else {
                current += char;
            }
        }
        if (current) {
            moves.push(Number(current));
        }

        return moves;
    }

    private parseInput(): { grid: string[]; moves: Move[] } {
        const blankIndex = this.input.indexOf('');
        const gridLines = this.input.slice(0, blankIndex);
        const width = Math.max(...gridLines.map((line) => line.length));
        const grid = gridLines.map((line) => line.padEnd(width, ' '));
        const moves = this.parseMoves(this.input[blankIndex + 1]);

        return { grid, moves };
    }
}
