import { day } from '../../helpers/day';

interface Token {
  value: number;
  depth: number;
}

export class year2021day18 extends day {
  override title = "Snailfish";
  private numbers: Token[][] = [];

  override preChallenge(): void {
    this.numbers = this.input.map((line) => this.parseLine(line));
  }

  override part1(): string {
    const clones = this.numbers.map((tokens) => tokens.map((t) => ({ ...t })));
    const sum = clones.reduce((acc, tokens) => this.reduceFully(this.add(acc, tokens)));

    return `Magnitude of final sum: ${this.magnitude(sum)}`;
  }

  override part2(): string {
    let max = 0;

    for (let i = 0; i < this.numbers.length; i++) {
      for (let j = 0; j < this.numbers.length; j++) {
        if (i === j) {
          continue;
        }

        const a = this.numbers[i].map((t) => ({ ...t }));
        const b = this.numbers[j].map((t) => ({ ...t }));
        const sum = this.reduceFully(this.add(a, b));
        const magnitude = this.magnitude(sum);

        if (magnitude > max) {
          max = magnitude;
        }
      }
    }

    return `Largest magnitude from any pair: ${max}`;
  }

  private parseLine(line: string): Token[] {
    const parsed: unknown = JSON.parse(line);
    const tokens: Token[] = [];

    this.flatten(parsed, 0, tokens);

    return tokens;
  }

  private flatten(node: unknown, depth: number, tokens: Token[]): void {
    if (Array.isArray(node)) {
      this.flatten(node[0], depth + 1, tokens);
      this.flatten(node[1], depth + 1, tokens);
    } else {
      tokens.push({ value: node as number, depth });
    }
  }

  private add(a: Token[], b: Token[]): Token[] {
    return [...a, ...b].map((t) => ({ value: t.value, depth: t.depth + 1 }));
  }

  private tryExplode(tokens: Token[]): boolean {
    const i = tokens.findIndex((t) => t.depth > 4);

    if (i === -1) {
      return false;
    }

    if (i > 0) {
      tokens[i - 1].value += tokens[i].value;
    }

    if (i + 2 < tokens.length) {
      tokens[i + 2].value += tokens[i + 1].value;
    }

    tokens.splice(i, 2, { value: 0, depth: tokens[i].depth - 1 });

    return true;
  }

  private trySplit(tokens: Token[]): boolean {
    const i = tokens.findIndex((t) => t.value >= 10);

    if (i === -1) {
      return false;
    }

    const { value, depth } = tokens[i];

    tokens.splice(
      i,
      1,
      { value: Math.floor(value / 2), depth: depth + 1 },
      { value: Math.ceil(value / 2), depth: depth + 1 },
    );

    return true;
  }

  private reduceFully(tokens: Token[]): Token[] {
    let changed = true;

    while (changed) {
      changed = this.tryExplode(tokens);

      if (!changed) {
        changed = this.trySplit(tokens);
      }
    }

    return tokens;
  }

  private magnitude(tokens: Token[]): number {
    const working = tokens.map((t) => ({ ...t }));

    while (working.length > 1) {
      const maxDepth = Math.max(...working.map((t) => t.depth));
      const i = working.findIndex(
        (t, idx) => t.depth === maxDepth && working[idx + 1]?.depth === maxDepth,
      );

      const collapsed = {
        value: 3 * working[i].value + 2 * working[i + 1].value,
        depth: working[i].depth - 1,
      };

      working.splice(i, 2, collapsed);
    }

    return working[0].value;
  }
}
