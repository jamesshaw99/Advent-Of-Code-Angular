import { day } from '../../helpers/day';
import { Cuboid, intersectCuboid, volume } from '../../helpers/cuboid';

interface Instruction {
  on: boolean;
  cuboid: Cuboid;
}

interface SignedRegion {
  cuboid: Cuboid;
  sign: 1 | -1;
}

export class year2021day22 extends day {
  override title = "Reactor Reboot";
  private instructions: Instruction[] = [];

  override preChallenge(): void {
    const pattern = /^(on|off) x=(-?\d+)\.\.(-?\d+),y=(-?\d+)\.\.(-?\d+),z=(-?\d+)\.\.(-?\d+)$/;

    this.instructions = this.input.map((line) => {
      const match = pattern.exec(line);
      if (!match) throw new Error(`Invalid instruction line: ${line}`);

      const [, state, x1, x2, y1, y2, z1, z2] = match;

      return {
        on: state === 'on',
        cuboid: {
          x1: Number(x1),
          x2: Number(x2),
          y1: Number(y1),
          y2: Number(y2),
          z1: Number(z1),
          z2: Number(z2),
        },
      };
    });
  }

  override part1(): string {
    const initializationInstructions = this.instructions.filter((instruction) =>
      this.isWithinInitializationRegion(instruction.cuboid),
    );

    return `Cubes on: ${this.computeLitCubeCount(initializationInstructions)}`;
  }

  override part2(): string {
    return `Cubes on: ${this.computeLitCubeCount(this.instructions)}`;
  }

  private isWithinInitializationRegion(cuboid: Cuboid): boolean {
    return (
      cuboid.x1 >= -50 &&
      cuboid.x2 <= 50 &&
      cuboid.y1 >= -50 &&
      cuboid.y2 <= 50 &&
      cuboid.z1 >= -50 &&
      cuboid.z2 <= 50
    );
  }

  /**
   * Counts lit cubes using signed-volume inclusion-exclusion rather than
   * materializing individual cubes, since part 2's cuboids can span
   * hundreds of thousands of units per axis.
   *
   * Each existing region that overlaps a new instruction gets a
   * cancelling, opposite-signed region added for that overlap before the
   * new instruction's own region (for "on") is appended. Summing every
   * region's signed volume then yields the correct lit-cube total,
   * regardless of how many times cuboids have overlapped and cancelled.
   * @param instructions The reboot instructions to apply, in order.
   * @returns The total number of cubes left on after applying them all.
   */
  private computeLitCubeCount(instructions: Instruction[]): number {
    const regions: SignedRegion[] = [];

    for (const instruction of instructions) {
      const cancellations: SignedRegion[] = [];

      for (const region of regions) {
        const overlap = intersectCuboid(region.cuboid, instruction.cuboid);
        if (overlap) cancellations.push({ cuboid: overlap, sign: region.sign === 1 ? -1 : 1 });
      }

      regions.push(...cancellations);
      if (instruction.on) regions.push({ cuboid: instruction.cuboid, sign: 1 });
    }

    return regions.reduce((sum, region) => sum + region.sign * volume(region.cuboid), 0);
  }
}
