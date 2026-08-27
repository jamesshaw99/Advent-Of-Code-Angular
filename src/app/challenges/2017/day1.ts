import { day } from '../../helpers/day';

export class year2017day1 extends day {
  override title = "Inverse Captcha";

  override part1(): string {
    return `Sum of digits matching the next digit: ${this.sumMatchingDigits(1)}`;
  }

  override part2(): string {
    const digits = this.input[0];
    return `Sum of digits matching the halfway digit: ${this.sumMatchingDigits(digits.length / 2)}`;
  }

  private sumMatchingDigits(offset: number): number {
    const digits = this.input[0];
    let sum = 0;
    for (let i = 0; i < digits.length; i++) {
      const next = digits[(i + offset) % digits.length];
      if (digits[i] === next) {
        sum += Number(digits[i]);
      }
    }
    return sum;
  }
}
