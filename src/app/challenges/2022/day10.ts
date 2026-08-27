import { day } from "../../helpers/day";

export class year2022day10 extends day {
  override title = "Cathode-Ray Tube";
    override part1(): string {
        const signalStrengths = this.runProgram((cycle, x) => {
            if (cycle >= 20 && (cycle - 20) % 40 === 0) {
                return cycle * x;
            }
            return undefined;
        });

        const sum = signalStrengths.reduce((acc, strength) => acc + strength, 0);
        return `Sum of signal strengths: ${sum}`;
    }

    override part2(): string {
        const pixels: string[] = [];

        this.runProgram((cycle, x) => {
            const column = (cycle - 1) % 40;
            pixels.push(Math.abs(column - x) <= 1 ? '#' : '.');
            return undefined;
        });

        const rows: string[] = [];
        for (let i = 0; i < pixels.length; i += 40) {
            rows.push(pixels.slice(i, i + 40).join(''));
        }

        return rows.join('\n');
    }

    private runProgram(onCycle: (cycle: number, x: number) => number | undefined): number[] {
        const results: number[] = [];
        let x = 1;
        let cycle = 0;

        const tick = (): void => {
            cycle++;
            const result = onCycle(cycle, x);
            if (result !== undefined) {
                results.push(result);
            }
        };

        for (const line of this.input) {
            if (line === 'noop') {
                tick();
            } else {
                const [, amountStr] = line.split(' ');
                tick();
                tick();
                x += parseInt(amountStr);
            }
        }

        return results;
    }
}
