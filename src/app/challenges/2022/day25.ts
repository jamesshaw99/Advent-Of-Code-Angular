import { day } from "../../helpers/day";

const DIGIT_VALUES: Record<string, number> = { '2': 2, '1': 1, '0': 0, '-': -1, '=': -2 };
const VALUE_DIGITS: [number, string][] = [[2, '2'], [1, '1'], [0, '0'], [-1, '-'], [-2, '=']];

export class year2022day25 extends day {
  override title = "Full of Hot Air";
    override part1(): string {
        const sum = this.input.reduce((acc, line) => acc + this.snafuToDecimal(line), 0);
        return `SNAFU sum: ${this.decimalToSnafu(sum)}`;
    }

    override part2(): string | Promise<string> {
        return 'I win'
    }

    private snafuToDecimal(snafu: string): number {
        return [...snafu].reduce((value, digit) => value * 5 + DIGIT_VALUES[digit], 0);
    }

    private decimalToSnafu(decimal: number): string {
        let value = decimal;
        let snafu = '';

        while (value !== 0) {
            const remainder = ((value % 5) + 5) % 5;
            const [digitValue, digit] = VALUE_DIGITS.find(([v]) => ((v % 5) + 5) % 5 === remainder)!;
            snafu = digit + snafu;
            value = (value - digitValue) / 5;
        }

        return snafu || '0';
    }
}
