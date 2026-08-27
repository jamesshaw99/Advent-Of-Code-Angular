import { day } from "../../helpers/day";

interface DigInstruction {
    dRow: number;
    dCol: number;
    distance: number;
}

const DIRECTIONS: Record<string, [number, number]> = {
    U: [-1, 0],
    D: [1, 0],
    L: [0, -1],
    R: [0, 1],
};

const HEX_DIRECTIONS: [number, number][] = [[0, 1], [1, 0], [0, -1], [-1, 0]];

export class year2023day18 extends day {
  override title = "Lavaduct Lagoon";
    override part1(): string {
        const instructions = this.input.map(line => {
            const [dir, distance] = line.split(' ');
            const [dRow, dCol] = DIRECTIONS[dir];
            return { dRow, dCol, distance: Number(distance) };
        });
        return `Cubic meters: ${this.calculateLagoonVolume(instructions)}`;
    }

    override part2(): string {
        const instructions = this.input.map(line => {
            const hex = line.split(' ')[2].slice(2, 8);
            const [dRow, dCol] = HEX_DIRECTIONS[Number(hex[5])];
            return { dRow, dCol, distance: parseInt(hex.slice(0, 5), 16) };
        });
        return `Cubic meters: ${this.calculateLagoonVolume(instructions)}`;
    }

    /**
     * Computes the total volume of the dug-out lagoon (trench plus interior) from a closed
     * loop of dig instructions, using the shoelace formula for the polygon area traced by the
     * trench centerline and Pick's theorem to convert that area into a count of whole cubes.
     * @param instructions the ordered sequence of moves forming the closed trench loop
     * @returns the total number of 1x1x1 cubes the lagoon can hold
     */
    private calculateLagoonVolume(instructions: DigInstruction[]): number {
        let row = 0;
        let col = 0;
        let doubleArea = 0;
        let perimeter = 0;

        for (const { dRow, dCol, distance } of instructions) {
            const nextRow = row + dRow * distance;
            const nextCol = col + dCol * distance;
            doubleArea += row * nextCol - nextRow * col;
            perimeter += distance;
            row = nextRow;
            col = nextCol;
        }

        const area = Math.abs(doubleArea) / 2;
        const interiorPoints = area - perimeter / 2 + 1;
        return interiorPoints + perimeter;
    }
}
