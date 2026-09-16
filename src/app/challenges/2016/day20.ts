import { day } from '../../helpers/day';
import { mergeIntervals } from '../../helpers/intervalUtils';

const MAX_IP = 4294967295;

export class year2016day20 extends day {
  override title = 'Firewall Rules';

  override part1(): string {
    return `Lowest allowed IP: ${this.lowestAllowedIp()}`;
  }

  override part2(): string {
    return `Count of allowed IPs: ${this.countAllowedIps(MAX_IP)}`;
  }

  lowestAllowedIp(): number {
    const merged = this.mergedBlockedRanges();
    return merged[0][0] > 0 ? 0 : merged[0][1] + 1;
  }

  countAllowedIps(maxIp: number): number {
    const merged = this.mergedBlockedRanges();
    const blockedCount = merged.reduce((sum, [start, end]) => sum + (end - start + 1), 0);
    return maxIp + 1 - blockedCount;
  }

  private mergedBlockedRanges(): [number, number][] {
    const ranges: [number, number][] = this.input.map(line => {
      const [start, end] = line.split('-').map(Number);
      return [start, end];
    });
    return mergeIntervals(ranges);
  }
}
