import { day } from '../../helpers/day';

export class year2024day3 extends day {
  override title = "Mull It Over";
  memory = '';
  override preChallenge(): void {
    this.memory = this.input.join('');
  }

  override part1(): string {
    const sum = this.calculate(this.memory);

    return `Results of multiplications: ${sum}`;
  }

  override part2(): string {
    const filteredInput = this.memory
      .split("don't()")
      .map((part, index) => {
        if (index === 0) return part;
        const [, ...enabled] = part.split('do()');
        return enabled.length ? enabled.join() : '';
      })
      .filter((part) => !!part)
      .join();

    const sum = this.calculate(filteredInput);
    return `Results of just enabled multiplications: ${sum}`;
  }

  calculate(input: string): number {
    const mulPattern = /mul\((\d{1,3}),(\d{1,3})\)/g;
    let match;
    let sum = 0;

    while ((match = mulPattern.exec(input)) !== null) {
      const [, x, y] = match;
      sum += parseInt(x, 10) * parseInt(y, 10);
    }
    return sum;
  }
}
