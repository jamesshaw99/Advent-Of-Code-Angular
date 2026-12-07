import { day } from '../../helpers/day';

export type Button =
  | { kind: 'append'; digits: string }
  | { kind: 'multiply'; factor: bigint }
  | { kind: 'divide'; divisor: bigint }
  | { kind: 'replace'; from: string; to: string }
  | { kind: 'oct' }
  | { kind: 'bksp' };

export class year2026day5 extends day {
  override title = 'Rhythmic Factory';
  readonly MAX_PRESSES = 3;
  readonly MAX_DISPLAY = 9999n;
  buttons: Button[] = [];

  override preChallenge(): void {
    const labels = [...this.input.join(' ').matchAll(/\[([^\]]+)\]/g)].map(match => match[1].trim());
    this.buttons = labels.map(label => this.parseButton(label));
  }

  override part1(): string {
    return `The reachable numbers sum to ${this.sum(this.reachable(this.MAX_PRESSES))}`;
  }

  override part2(): string {
    return `Every number the four-digit screen can show sums to ${this.sum(this.reachable(Infinity, this.MAX_DISPLAY))}`;
  }

  sum(values: Set<string>): bigint {
    return [...values].reduce((total, value) => total + BigInt(value), 0n);
  }

  parseButton(label: string): Button {
    if (label === 'oct') {
      return { kind: 'oct' };
    }
    if (label === 'bksp') {
      return { kind: 'bksp' };
    }
    if (label.startsWith('*')) {
      return { kind: 'multiply', factor: BigInt(label.slice(1)) };
    }
    if (label.startsWith('/')) {
      return { kind: 'divide', divisor: BigInt(label.slice(1)) };
    }
    if (label.includes('->')) {
      const [from, to] = label.split('->');
      return { kind: 'replace', from, to };
    }
    return { kind: 'append', digits: label };
  }

  press(value: string, button: Button): string {
    switch (button.kind) {
      case 'append':
        return this.normalise(value === '0' ? button.digits : value + button.digits);
      case 'multiply':
        return (BigInt(value) * button.factor).toString();
      case 'divide':
        return (BigInt(value) / button.divisor).toString();
      case 'replace':
        return this.normalise(value.split(button.from).join(button.to));
      case 'oct':
        return BigInt(value).toString(8);
      case 'bksp':
        return value.length === 1 ? '0' : value.slice(0, -1);
    }
  }

  normalise(digits: string): string {
    return digits.length === 0 ? '0' : BigInt(digits).toString();
  }

  reachable(maxPresses: number, maxValue?: bigint): Set<string> {
    const seen = new Set<string>(['0']);
    let frontier = ['0'];

    for (let presses = 0; presses < maxPresses && frontier.length > 0; presses++) {
      const next: string[] = [];
      for (const value of frontier) {
        for (const button of this.buttons) {
          const result = this.press(value, button);
          if (maxValue !== undefined && BigInt(result) > maxValue) {
            continue;
          }
          if (!seen.has(result)) {
            seen.add(result);
            next.push(result);
          }
        }
      }
      frontier = next;
    }

    return seen;
  }
}
