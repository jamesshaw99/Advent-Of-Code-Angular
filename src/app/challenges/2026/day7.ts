import { day } from '../../helpers/day';
import { Point } from '../../models/point';

export interface Equation {
  coefficients: Map<string, bigint>;
  constants: [bigint, bigint];
}

export class year2026day7 extends day {
  override title = 'Lava Flows';
  equations: Equation[] = [];
  private solved: Map<string, Equation> | null = null;

  override preChallenge(): void {
    this.equations = this.input
      .map(line => line.trim())
      .filter(line => line.length > 0)
      .map(line => this.parseEquation(line));
    this.solved = null;
  }

  override part1(): string {
    const { x, y } = this.locate('SHOVEL');
    return `The SHOVEL is at ${x},${y}`;
  }

  override part2(): string {
    const { x, y } = this.locate('X');
    return `The X is at ${x},${y}`;
  }

  parseEquation(line: string): Equation {
    const at = line.match(/^(\w+) is at (-?\d+),(-?\d+)$/);
    if (at) {
      return { coefficients: new Map([[at[1], 1n]]), constants: [BigInt(at[2]), BigInt(at[3])] };
    }

    const offset = line.match(/^(\w+) is ([+-]?\d+),([+-]?\d+) from (\w+)$/);
    if (offset) {
      return {
        coefficients: this.combine([[offset[1], 1n], [offset[4], -1n]]),
        constants: [BigInt(offset[2]), BigInt(offset[3])],
      };
    }

    const between = line.match(/^(\w+) is between (\w+) and (\w+)$/);
    if (between) {
      return {
        coefficients: this.combine([[between[1], 2n], [between[2], -1n], [between[3], -1n]]),
        constants: [0n, 0n],
      };
    }

    throw new Error(`Unrecognised instruction: ${line}`);
  }

  locate(name: string): Point {
    const row = this.solve().get(name);
    if (!row || row.coefficients.size !== 1) {
      throw new Error(`${name} can't be located from the instructions`);
    }
    const coefficient = row.coefficients.get(name)!;
    const toNumber = (constant: bigint) =>
      constant % coefficient === 0n ? Number(constant / coefficient) : Number(constant) / Number(coefficient);
    return { x: toNumber(row.constants[0]), y: toNumber(row.constants[1]) };
  }

  solve(): Map<string, Equation> {
    if (this.solved) {
      return this.solved;
    }

    const pivots = new Map<string, Equation>();
    for (const source of this.equations) {
      const row: Equation = { coefficients: new Map(source.coefficients), constants: [...source.constants] };
      for (const location of [...row.coefficients.keys()]) {
        const pivot = pivots.get(location);
        if (pivot && row.coefficients.has(location)) {
          this.eliminate(row, pivot, location);
        }
      }

      if (row.coefficients.size === 0) {
        if (row.constants.some(constant => constant !== 0n)) {
          throw new Error('The instructions contradict each other');
        }
        continue;
      }

      const [pivotLocation] = [...row.coefficients.entries()]
        .sort(([, a], [, b]) => (this.abs(a) < this.abs(b) ? -1 : this.abs(a) > this.abs(b) ? 1 : 0))[0];
      for (const other of pivots.values()) {
        if (other.coefficients.has(pivotLocation)) {
          this.eliminate(other, row, pivotLocation);
        }
      }
      pivots.set(pivotLocation, row);
    }

    this.solved = pivots;
    return pivots;
  }

  private eliminate(row: Equation, pivot: Equation, location: string): void {
    const pivotCoefficient = pivot.coefficients.get(location)!;
    const rowCoefficient = row.coefficients.get(location)!;

    for (const [name, value] of row.coefficients) {
      row.coefficients.set(name, value * pivotCoefficient);
    }
    for (const [name, value] of pivot.coefficients) {
      row.coefficients.set(name, (row.coefficients.get(name) ?? 0n) - rowCoefficient * value);
    }
    row.constants = row.constants.map(
      (constant, axis) => constant * pivotCoefficient - rowCoefficient * pivot.constants[axis]
    ) as [bigint, bigint];

    this.normalise(row);
  }

  private normalise(row: Equation): void {
    for (const [name, value] of row.coefficients) {
      if (value === 0n) {
        row.coefficients.delete(name);
      }
    }

    let divisor = 0n;
    for (const value of [...row.coefficients.values(), ...row.constants]) {
      divisor = this.gcd(divisor, value);
    }
    if (divisor > 1n) {
      for (const [name, value] of row.coefficients) {
        row.coefficients.set(name, value / divisor);
      }
      row.constants = row.constants.map(constant => constant / divisor) as [bigint, bigint];
    }
  }

  private combine(terms: [string, bigint][]): Map<string, bigint> {
    const coefficients = new Map<string, bigint>();
    for (const [name, value] of terms) {
      coefficients.set(name, (coefficients.get(name) ?? 0n) + value);
    }
    for (const [name, value] of coefficients) {
      if (value === 0n) {
        coefficients.delete(name);
      }
    }
    return coefficients;
  }

  private abs(value: bigint): bigint {
    return value < 0n ? -value : value;
  }

  private gcd(a: bigint, b: bigint): bigint {
    let x = this.abs(a);
    let y = this.abs(b);
    while (y !== 0n) {
      [x, y] = [y, x % y];
    }
    return x;
  }
}
