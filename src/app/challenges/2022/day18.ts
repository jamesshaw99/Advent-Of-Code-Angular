import { day } from "../../helpers/day";
import { bfs } from "../../helpers/graphSearch";

type Cube = readonly [number, number, number];

const NEIGHBOR_OFFSETS: readonly Cube[] = [
    [1, 0, 0], [-1, 0, 0],
    [0, 1, 0], [0, -1, 0],
    [0, 0, 1], [0, 0, -1],
];

export class year2022day18 extends day {
  override title = "Boiling Boulders";
    override part1(): string {
        const cubes = this.parseCubes();
        const occupied = new Set(cubes.map((cube) => cube.join(',')));

        const surfaceArea = cubes.reduce(
            (total, cube) => total + this.neighbors(cube).filter((n) => !occupied.has(n.join(','))).length,
            0
        );

        return `Surface area: ${surfaceArea}`;
    }

    override part2(): string {
        const cubes = this.parseCubes();
        const occupied = new Set(cubes.map((cube) => cube.join(',')));
        const bounds = this.bounds(cubes);

        const outside = bfs(
            [bounds.min[0], bounds.min[1], bounds.min[2]] as Cube,
            (cube) => cube.join(','),
            (cube) =>
                this.neighbors(cube).filter(
                    (n) => !occupied.has(n.join(',')) && this.inBounds(n, bounds)
                )
        );
        const outsideKeys = new Set(outside.keys());

        const exteriorSurfaceArea = cubes.reduce(
            (total, cube) => total + this.neighbors(cube).filter((n) => outsideKeys.has(n.join(','))).length,
            0
        );

        return `Exterior surface area: ${exteriorSurfaceArea}`;
    }

    private neighbors(cube: Cube): Cube[] {
        return NEIGHBOR_OFFSETS.map(([dx, dy, dz]) => [cube[0] + dx, cube[1] + dy, cube[2] + dz] as Cube);
    }

    private inBounds(cube: Cube, bounds: { min: Cube; max: Cube }): boolean {
        return (
            cube[0] >= bounds.min[0] && cube[0] <= bounds.max[0] &&
            cube[1] >= bounds.min[1] && cube[1] <= bounds.max[1] &&
            cube[2] >= bounds.min[2] && cube[2] <= bounds.max[2]
        );
    }

    private bounds(cubes: Cube[]): { min: Cube; max: Cube } {
        const min: [number, number, number] = [Infinity, Infinity, Infinity];
        const max: [number, number, number] = [-Infinity, -Infinity, -Infinity];

        for (const cube of cubes) {
            for (let axis = 0; axis < 3; axis++) {
                min[axis] = Math.min(min[axis], cube[axis] - 1);
                max[axis] = Math.max(max[axis], cube[axis] + 1);
            }
        }

        return { min, max };
    }

    private parseCubes(): Cube[] {
        return this.input.map((line) => line.split(',').map(Number) as unknown as Cube);
    }
}
