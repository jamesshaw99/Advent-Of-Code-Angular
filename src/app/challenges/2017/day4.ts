import { day } from '../../helpers/day';

export class year2017day4 extends day {
  override title = "High-Entropy Passphrases";

  override part1(): string {
    const validCount = this.input.filter(line => this.isValid(line.trim().split(/\s+/))).length;
    return `Number of valid passphrases (no duplicate words): ${validCount}`;
  }

  override part2(): string {
    const validCount = this.input.filter(line => {
      const words = line.trim().split(/\s+/);
      const normalized = words.map(word => word.split('').sort().join(''));
      return this.isValid(normalized);
    }).length;
    return `Number of valid passphrases (no anagram duplicates): ${validCount}`;
  }

  private isValid(words: string[]): boolean {
    return new Set(words).size === words.length;
  }
}
