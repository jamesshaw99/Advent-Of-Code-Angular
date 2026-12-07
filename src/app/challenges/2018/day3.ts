import { day } from '../../helpers/day';
import { countOccurrences } from '../../helpers/collections';

interface Claim {
  id: number;
  x: number;
  y: number;
  width: number;
  height: number;
}

export class year2018day3 extends day {
  override title = "No Matter How You Slice It";
  private claims: Claim[] = [];

  override preChallenge(): void {
    this.claims = this.input.map(line => {
      const match = line.match(/#(\d+) @ (\d+),(\d+): (\d+)x(\d+)/);
      if (!match) {
        throw new Error(`Could not parse claim: ${line}`);
      }
      const [, id, x, y, width, height] = match.map(Number);
      return { id, x, y, width, height };
    });
  }

  override part1(): string {
    const overlapCounts = this.buildOverlapCounts();
    const overlapping = [...overlapCounts.values()].filter(count => count >= 2).length;
    return `Square inches claimed by two or more claims: ${overlapping}`;
  }

  override part2(): string {
    const overlapCounts = this.buildOverlapCounts();

    for (const claim of this.claims) {
      let isIntact = true;
      for (let x = claim.x; x < claim.x + claim.width && isIntact; x++) {
        for (let y = claim.y; y < claim.y + claim.height; y++) {
          if ((overlapCounts.get(`${x},${y}`) ?? 0) > 1) {
            isIntact = false;
            break;
          }
        }
      }
      if (isIntact) {
        return `Claim with no overlap: ${claim.id}`;
      }
    }

    return 'No non-overlapping claim found';
  }

  private buildOverlapCounts(): Map<string, number> {
    return countOccurrences(this.claimedCells());
  }

  private *claimedCells(): Generator<string> {
    for (const claim of this.claims) {
      for (let x = claim.x; x < claim.x + claim.width; x++) {
        for (let y = claim.y; y < claim.y + claim.height; y++) {
          yield `${x},${y}`;
        }
      }
    }
  }
}
