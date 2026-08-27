import { day } from "../../helpers/day";
import { add3, Point3 } from "../../helpers/vector3";

const DIRECTION_DELTAS: Record<string, Point3> = {
    n: { x: 0, y: 1, z: -1 },
    s: { x: 0, y: -1, z: 1 },
    ne: { x: 1, y: 0, z: -1 },
    sw: { x: -1, y: 0, z: 1 },
    nw: { x: -1, y: 1, z: 0 },
    se: { x: 1, y: -1, z: 0 },
};

export class year2017day11 extends day {
    override title = "Hex Ed";

    override part1(): string {
        const position = this.parseDirections().reduce((current, direction) => this.step(current, direction), { x: 0, y: 0, z: 0 });
        return `Distance from the origin: ${this.distance(position)}`;
    }

    override part2(): string {
        let position: Point3 = { x: 0, y: 0, z: 0 };
        let maxDistance = 0;

        for (const direction of this.parseDirections()) {
            position = this.step(position, direction);
            maxDistance = Math.max(maxDistance, this.distance(position));
        }

        return `Furthest distance reached during the walk: ${maxDistance}`;
    }

    private parseDirections(): string[] {
        return this.input[0].split(',').map(direction => direction.trim());
    }

    private step(position: Point3, direction: string): Point3 {
        return add3(position, DIRECTION_DELTAS[direction]);
    }

    private distance(position: Point3): number {
        return (Math.abs(position.x) + Math.abs(position.y) + Math.abs(position.z)) / 2;
    }
}
