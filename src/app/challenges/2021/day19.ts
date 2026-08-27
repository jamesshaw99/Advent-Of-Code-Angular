import { day } from '../../helpers/day';
import { add3, manhattan3, Point3, ROTATIONS_24, sub3 } from '../../helpers/vector3';

interface ResolvedScanner {
  transform: (p: Point3) => Point3;
  position: Point3;
}

interface Resolution {
  allBeacons: Set<string>;
  scannerPositions: Point3[];
}

interface Match {
  rotation: (p: Point3) => Point3;
  offset: Point3;
}

export class year2021day19 extends day {
  override title = "Beacon Scanner";
  private scannerBeacons: Point3[][] = [];
  private resolution: Resolution | undefined;

  override preChallenge(): void {
    this.scannerBeacons = [];
    let current: Point3[] = [];

    for (const line of this.input) {
      if (line.startsWith('--- scanner')) {
        current = [];
        this.scannerBeacons.push(current);
      } else if (line.trim().length > 0) {
        const [x, y, z] = line.split(',').map(Number);
        current.push({ x, y, z });
      }
    }
  }

  override part1(): string {
    return `Number of beacons: ${this.getResolution().allBeacons.size}`;
  }

  override part2(): string {
    const positions = this.getResolution().scannerPositions;
    let maxDistance = 0;

    for (let i = 0; i < positions.length; i++) {
      for (let j = i + 1; j < positions.length; j++) {
        maxDistance = Math.max(maxDistance, manhattan3(positions[i], positions[j]));
      }
    }

    return `Largest Manhattan distance: ${maxDistance}`;
  }

  private getResolution(): Resolution {
    if (!this.resolution) {
      this.resolution = this.resolveAll();
    }
    return this.resolution;
  }

  private fingerprint(beacons: Point3[]): Set<number> {
    const distances = new Set<number>();

    for (let i = 0; i < beacons.length; i++) {
      for (let j = i + 1; j < beacons.length; j++) {
        const dx = beacons[i].x - beacons[j].x;
        const dy = beacons[i].y - beacons[j].y;
        const dz = beacons[i].z - beacons[j].z;
        distances.add(dx * dx + dy * dy + dz * dz);
      }
    }

    return distances;
  }

  private sharesEnoughFingerprint(a: Set<number>, b: Set<number>): boolean {
    let shared = 0;
    const [smaller, larger] = a.size <= b.size ? [a, b] : [b, a];

    for (const value of smaller) {
      if (larger.has(value)) {
        shared++;
        if (shared >= 66) {
          return true;
        }
      }
    }

    return false;
  }

  /**
   * Searches all 24 axis-aligned rotations for one under which at least 12 of
   * `candidateBeacons`, once rotated and offset by a single shared translation,
   * exactly coincide with 12 of `fixedBeacons`. For each rotation, every
   * fixed/rotated-candidate pair implies a candidate offset; the correct
   * rotation is the one where 12 or more pairs agree on the same offset, since
   * that many independent points landing on the same translation cannot happen
   * by chance. Returns the first such rotation/offset found, or null if no
   * rotation produces an offset shared by at least 12 pairs.
   */
  private tryMatch(fixedBeacons: Point3[], candidateBeacons: Point3[]): Match | null {
    for (const rotation of ROTATIONS_24) {
      const rotatedCandidate = candidateBeacons.map(rotation);
      const offsetCounts = new Map<string, number>();

      for (const fixed of fixedBeacons) {
        for (const rotated of rotatedCandidate) {
          const offset = sub3(fixed, rotated);
          const offsetKey = `${offset.x},${offset.y},${offset.z}`;
          const count = (offsetCounts.get(offsetKey) ?? 0) + 1;
          offsetCounts.set(offsetKey, count);

          if (count >= 12) {
            return { rotation, offset };
          }
        }
      }
    }

    return null;
  }

  private resolveAll(): Resolution {
    const scannerCount = this.scannerBeacons.length;
    const fingerprints = this.scannerBeacons.map((beacons) => this.fingerprint(beacons));
    const matches = new Map<string, Match>();

    for (let i = 0; i < scannerCount; i++) {
      for (let j = i + 1; j < scannerCount; j++) {
        if (!this.sharesEnoughFingerprint(fingerprints[i], fingerprints[j])) {
          continue;
        }

        const forwardMatch = this.tryMatch(this.scannerBeacons[i], this.scannerBeacons[j]);
        if (forwardMatch) {
          matches.set(`${i},${j}`, forwardMatch);
        }

        const backwardMatch = this.tryMatch(this.scannerBeacons[j], this.scannerBeacons[i]);
        if (backwardMatch) {
          matches.set(`${j},${i}`, backwardMatch);
        }
      }
    }

    const resolved = new Array<ResolvedScanner | undefined>(scannerCount);
    resolved[0] = { transform: (p) => p, position: { x: 0, y: 0, z: 0 } };

    const queue: number[] = [0];
    let head = 0;

    while (head < queue.length) {
      const currentIndex = queue[head++];
      const currentScanner = resolved[currentIndex]!;

      for (let other = 0; other < scannerCount; other++) {
        if (resolved[other]) {
          continue;
        }

        const match = matches.get(`${currentIndex},${other}`);
        if (!match) {
          continue;
        }

        const combinedTransform = (p: Point3): Point3 => currentScanner.transform(add3(match.rotation(p), match.offset));
        const combinedPosition = combinedTransform({ x: 0, y: 0, z: 0 });

        resolved[other] = { transform: combinedTransform, position: combinedPosition };
        queue.push(other);
      }
    }

    const allBeacons = new Set<string>();
    const scannerPositions: Point3[] = [];

    for (let i = 0; i < scannerCount; i++) {
      const scanner = resolved[i]!;
      scannerPositions.push(scanner.position);

      for (const beacon of this.scannerBeacons[i]) {
        const globalBeacon = scanner.transform(beacon);
        allBeacons.add(`${globalBeacon.x},${globalBeacon.y},${globalBeacon.z}`);
      }
    }

    return { allBeacons, scannerPositions };
  }
}
