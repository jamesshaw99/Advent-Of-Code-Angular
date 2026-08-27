import { day } from '../../helpers/day';

export class year2021day17 extends day {
  override title = "Trick Shot";
  private xMin = 0;
  private xMax = 0;
  private yMin = 0;
  private yMax = 0;

  override preChallenge(): void {
    const match = this.input[0].match(/target area: x=(-?\d+)\.\.(-?\d+), y=(-?\d+)\.\.(-?\d+)/);

    if (match) {
      this.xMin = Number(match[1]);
      this.xMax = Number(match[2]);
      this.yMin = Number(match[3]);
      this.yMax = Number(match[4]);
    }
  }

  override part1(): string {
    return `Highest y position: ${this.simulateAll().maxHeight}`;
  }

  override part2(): string {
    return `Number of velocities that hit the target: ${this.simulateAll().hitCount}`;
  }

  private simulateAll(): { maxHeight: number; hitCount: number } {
    let maxHeight = -Infinity;
    let hitCount = 0;

    for (let vx = 1; vx <= this.xMax; vx++) {
      for (let vy = this.yMin; vy <= -this.yMin; vy++) {
        const result = this.simulateTrajectory(vx, vy);

        if (result.hit) {
          hitCount++;
          maxHeight = Math.max(maxHeight, result.peakY);
        }
      }
    }

    return { maxHeight, hitCount };
  }

  private simulateTrajectory(initialVx: number, initialVy: number): { hit: boolean; peakY: number } {
    let x = 0;
    let y = 0;
    let vx = initialVx;
    let vy = initialVy;
    let peakY = 0;

    while (x <= this.xMax && y >= this.yMin) {
      x += vx;
      y += vy;
      peakY = Math.max(peakY, y);

      if (vx > 0) {
        vx--;
      } else if (vx < 0) {
        vx++;
      }
      vy--;

      if (x >= this.xMin && x <= this.xMax && y >= this.yMin && y <= this.yMax) {
        return { hit: true, peakY };
      }
    }

    return { hit: false, peakY };
  }
}
