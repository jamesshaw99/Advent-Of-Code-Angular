import { day } from "../../helpers/day";

export class year2017day24 extends day {
    override title = "Electromagnetic Moat";

    override part1(): string {
        const { maxStrength } = this.buildStrongestBridge(this.parseComponents(this.input));
        return `Strength of the strongest bridge: ${maxStrength}`;
    }

    override part2(): string {
        const { longestStrength } = this.buildStrongestBridge(this.parseComponents(this.input));
        return `Strength of the strongest longest bridge: ${longestStrength}`;
    }

    private parseComponents(lines: string[]): [number, number][] {
        return lines.map(line => {
            const [a, b] = line.split('/').map(Number);
            return [a, b] as [number, number];
        });
    }

    private buildStrongestBridge(components: [number, number][]): { maxStrength: number; longestStrength: number } {
        const used = new Array<boolean>(components.length).fill(false);
        let maxStrength = 0;
        let longestLength = 0;
        let longestStrength = 0;

        const search = (port: number, length: number, strength: number): void => {
            if (strength > maxStrength) maxStrength = strength;
            if (length > longestLength || (length === longestLength && strength > longestStrength)) {
                longestLength = length;
                longestStrength = strength;
            }

            for (let i = 0; i < components.length; i++) {
                if (used[i]) continue;
                const [a, b] = components[i];
                if (a !== port && b !== port) continue;

                used[i] = true;
                const nextPort = a === port ? b : a;
                search(nextPort, length + 1, strength + a + b);
                used[i] = false;
            }
        };

        search(0, 0, 0);

        return { maxStrength, longestStrength };
    }
}
