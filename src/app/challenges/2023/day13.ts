import { day } from "../../helpers/day";

export class year2023day13 extends day {
  override title = "Point of Incidence";
    override part1(): string {
        return `Summary: ${this.summarize(0)}`;
    }

    override part2(): string {
        return `Summary: ${this.summarize(1)}`;
    }

    private summarize(targetDiff: number): number {
        return this.buildPatterns()
            .map(pattern => this.summarizePattern(pattern, targetDiff))
            .reduce((sum, current) => sum + current, 0);
    }

    private summarizePattern(lines: string[], targetDiff: number): number {
        const horizontal = this.findReflectionLine(lines, targetDiff);
        if (horizontal !== undefined) return horizontal * 100;

        const vertical = this.findReflectionLine(this.transpose(lines), targetDiff);
        return vertical ?? 0;
    }

    private findReflectionLine(lines: string[], targetDiff: number): number | undefined {
        for (let i = 1; i < lines.length; i++) {
            let diff = 0;
            for (let offset = 0; i - 1 - offset >= 0 && i + offset < lines.length; offset++) {
                diff += this.countMismatches(lines[i - 1 - offset], lines[i + offset]);
                if (diff > targetDiff) break;
            }
            if (diff === targetDiff) return i;
        }
        return undefined;
    }

    private countMismatches(a: string, b: string): number {
        let diff = 0;
        for (let i = 0; i < a.length; i++) {
            if (a[i] !== b[i]) diff++;
        }
        return diff;
    }

    private transpose(lines: string[]): string[] {
        const columns: string[] = [];
        for (let c = 0; c < lines[0].length; c++) {
            columns.push(lines.map(row => row[c]).join(''));
        }
        return columns;
    }

    private buildPatterns(): string[][] {
        const patterns: string[][] = [[]];
        for (const line of this.input) {
            if (line === '') {
                patterns.push([]);
            } else {
                patterns[patterns.length - 1].push(line);
            }
        }
        return patterns.filter(pattern => pattern.length > 0);
    }
}
