import { day } from '../../helpers/day';
import { Point3, manhattan3 } from '../../helpers/vector3';

interface Bot {
  pos: Point3;
  r: number;
}

interface Cube {
  x: number;
  y: number;
  z: number;
  size: number;
}

interface CubeEntry {
  cube: Cube;
  potential: number;
  distance: number;
}

export class year2018day23 extends day {
  override title = "Experimental Emergency Teleportation";
  private bots: Bot[] = [];

  override preChallenge(): void {
    this.bots = this.input.filter(line => line.trim().length > 0).map(line => this.parseBot(line));
  }

  override part1(): string {
    const strongest = this.bots.reduce((max, bot) => (bot.r > max.r ? bot : max), this.bots[0]);
    const count = this.bots.filter(bot => manhattan3(strongest.pos, bot.pos) <= strongest.r).length;
    return `Bots in range: ${count}`;
  }

  override part2(): string {
    const distance = this.findBestPointDistance();
    return `Distance to best point: ${distance}`;
  }

  private parseBot(line: string): Bot {
    const match = line.match(/pos=<(-?\d+),(-?\d+),(-?\d+)>, r=(\d+)/);
    if (!match) {
      throw new Error(`Invalid bot line: ${line}`);
    }
    const [, x, y, z, r] = match;
    return { pos: { x: Number(x), y: Number(y), z: Number(z) }, r: Number(r) };
  }

  /**
   * Finds the point with the most nanobots in range via branch-and-bound octree search:
   * starting from a single cube covering every bot's reachable space, repeatedly splits
   * the most promising cube (highest possible bots-in-range, then closest to the origin,
   * then smallest) into 8 octants until the best-ranked cube shrinks to a single point,
   * which is guaranteed to be optimal because the priority ordering can never be beaten
   * by any cube popped afterwards.
   */
  private findBestPointDistance(): number {
    const queue: CubeEntry[] = [this.makeCubeEntry(this.buildBoundingCube(), this.bots)];

    while (queue.length > 0) {
      let bestIndex = 0;
      for (let i = 1; i < queue.length; i++) {
        if (this.compareCubeEntries(queue[i], queue[bestIndex]) < 0) {
          bestIndex = i;
        }
      }

      const [best] = queue.splice(bestIndex, 1);
      if (best.cube.size === 1) {
        return best.distance;
      }

      const half = best.cube.size / 2;
      for (let i = 0; i < 8; i++) {
        const child: Cube = {
          x: best.cube.x + (i & 1 ? half : 0),
          y: best.cube.y + (i & 2 ? half : 0),
          z: best.cube.z + (i & 4 ? half : 0),
          size: half,
        };
        const entry = this.makeCubeEntry(child, this.bots);
        if (entry.potential > 0) {
          queue.push(entry);
        }
      }
    }

    throw new Error('No candidate point found');
  }

  private buildBoundingCube(): Cube {
    const coords: number[] = [];
    this.bots.forEach(bot => {
      coords.push(bot.pos.x - bot.r, bot.pos.x + bot.r);
      coords.push(bot.pos.y - bot.r, bot.pos.y + bot.r);
      coords.push(bot.pos.z - bot.r, bot.pos.z + bot.r);
    });

    const minCoord = coords.reduce((min, value) => Math.min(min, value), coords[0]);
    const maxCoord = coords.reduce((max, value) => Math.max(max, value), coords[0]);

    let size = 1;
    while (size < maxCoord - minCoord) {
      size *= 2;
    }

    return { x: minCoord, y: minCoord, z: minCoord, size };
  }

  private makeCubeEntry(cube: Cube, bots: Bot[]): CubeEntry {
    return {
      cube,
      potential: bots.filter(bot => this.minDistanceToCube(bot.pos, cube) <= bot.r).length,
      distance: this.minDistanceToCube({ x: 0, y: 0, z: 0 }, cube),
    };
  }

  private minDistanceToCube(pos: Point3, cube: Cube): number {
    return (
      this.axisContribution(pos.x, cube.x, cube.size) +
      this.axisContribution(pos.y, cube.y, cube.size) +
      this.axisContribution(pos.z, cube.z, cube.size)
    );
  }

  private axisContribution(posValue: number, cubeValue: number, size: number): number {
    if (posValue < cubeValue) {
      return cubeValue - posValue;
    }
    if (posValue > cubeValue + size - 1) {
      return posValue - (cubeValue + size - 1);
    }
    return 0;
  }

  private compareCubeEntries(a: CubeEntry, b: CubeEntry): number {
    if (a.potential !== b.potential) {
      return b.potential - a.potential;
    }
    if (a.distance !== b.distance) {
      return a.distance - b.distance;
    }
    return a.cube.size - b.cube.size;
  }
}
