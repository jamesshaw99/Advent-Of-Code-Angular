import { day } from "../../helpers/day";

interface Hailstone {
    px: number; py: number; pz: number;
    vx: number; vy: number; vz: number;
}

export class year2023day24 extends day {
  override title = "Never Tell Me The Odds";
    override part1(): string {
        return `Intersecting pairs: ${this.countIntersections(200000000000000, 400000000000000)}`;
    }

    override part2(): string {
        const hailstones = this.parseHailstones();
        const [px, py, pz] = this.findThrowPosition(hailstones);
        return `Sum of coordinates: ${Math.round(px + py + pz)}`;
    }

    private countIntersections(min: number, max: number): number {
        const hailstones = this.parseHailstones();
        let count = 0;

        for (let i = 0; i < hailstones.length; i++) {
            for (let j = i + 1; j < hailstones.length; j++) {
                if (this.intersectsWithinArea(hailstones[i], hailstones[j], min, max)) count++;
            }
        }

        return count;
    }

    private intersectsWithinArea(a: Hailstone, b: Hailstone, min: number, max: number): boolean {
        const denominator = a.vx * b.vy - a.vy * b.vx;
        if (denominator === 0) return false;

        const t = ((b.px - a.px) * b.vy - (b.py - a.py) * b.vx) / denominator;
        const s = ((b.px - a.px) * a.vy - (b.py - a.py) * a.vx) / denominator;
        if (t < 0 || s < 0) return false;

        const x = a.px + a.vx * t;
        const y = a.py + a.vy * t;
        return x >= min && x <= max && y >= min && y <= max;
    }

    /**
     * Solves for the thrown rock's starting position that hits every hailstone at some future
     * time, using the identity that for a colliding rock (P, V) and each hailstone (Pi, Vi),
     * (P - Pi) x (V - Vi) = 0. Subtracting this identity for two different hailstones cancels the
     * nonlinear P x V term, leaving 3 linear equations per pair in the 6 unknowns (rock position
     * and velocity); two such pairs give a 6x6 linear system solved by Gaussian elimination.
     * @param hailstones the parsed hailstone positions and velocities (only the first 3 are used)
     * @returns the rock's [x, y, z] starting position
     */
    private findThrowPosition(hailstones: Hailstone[]): [number, number, number] {
        const [h0, h1, h2] = hailstones;

        const buildRows = (a: Hailstone, b: Hailstone): number[][] => {
            const kx = a.vx - b.vx, ky = a.vy - b.vy, kz = a.vz - b.vz;
            const mx = a.px - b.px, my = a.py - b.py, mz = a.pz - b.pz;
            const rhsX = a.py * a.vz - a.pz * a.vy - (b.py * b.vz - b.pz * b.vy);
            const rhsY = a.pz * a.vx - a.px * a.vz - (b.pz * b.vx - b.px * b.vz);
            const rhsZ = a.px * a.vy - a.py * a.vx - (b.px * b.vy - b.py * b.vx);

            return [
                [0, kz, -ky, 0, -mz, my, rhsX],
                [-kz, 0, kx, mz, 0, -mx, rhsY],
                [ky, -kx, 0, -my, mx, 0, rhsZ],
            ];
        };

        const matrix = [...buildRows(h0, h1), ...buildRows(h0, h2)];
        const solution = this.solveLinearSystem(matrix);
        return [solution[0], solution[1], solution[2]];
    }

    private solveLinearSystem(matrix: number[][]): number[] {
        const rows = matrix.length;

        for (let col = 0; col < rows; col++) {
            let pivotRow = col;
            for (let row = col + 1; row < rows; row++) {
                if (Math.abs(matrix[row][col]) > Math.abs(matrix[pivotRow][col])) pivotRow = row;
            }
            [matrix[col], matrix[pivotRow]] = [matrix[pivotRow], matrix[col]];

            for (let row = 0; row < rows; row++) {
                if (row === col) continue;
                const factor = matrix[row][col] / matrix[col][col];
                for (let c = col; c <= rows; c++) {
                    matrix[row][c] -= factor * matrix[col][c];
                }
            }
        }

        return matrix.map((row, index) => row[rows] / row[index]);
    }

    private parseHailstones(): Hailstone[] {
        return this.input.map(line => {
            const [position, velocity] = line.split(' @ ');
            const [px, py, pz] = position.split(',').map(value => Number(value.trim()));
            const [vx, vy, vz] = velocity.split(',').map(value => Number(value.trim()));
            return { px, py, pz, vx, vy, vz };
        });
    }
}
