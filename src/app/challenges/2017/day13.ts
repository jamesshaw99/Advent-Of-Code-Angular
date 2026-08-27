import { day } from "../../helpers/day";

interface Scanner {
    depth: number;
    range: number;
}

export class year2017day13 extends day {
    override title = "Packet Scanners";

    override part1(): string {
        const scanners = this.parseScanners();
        const severity = scanners
            .filter(scanner => this.isCaughtAt(scanner, scanner.depth))
            .reduce((sum, scanner) => sum + scanner.depth * scanner.range, 0);

        return `Trip severity: ${severity}`;
    }

    override part2(): string {
        const scanners = this.parseScanners();
        let delay = 0;

        while (scanners.some(scanner => this.isCaughtAt(scanner, scanner.depth + delay))) {
            delay++;
        }

        return `Minimum delay to avoid every scanner: ${delay}`;
    }

    private isCaughtAt(scanner: Scanner, time: number): boolean {
        if (scanner.range === 1) return true;
        return time % (2 * (scanner.range - 1)) === 0;
    }

    private parseScanners(): Scanner[] {
        return this.input
            .filter(line => line.trim().length > 0)
            .map(line => {
                const [depth, range] = line.split(':').map(part => Number(part.trim()));
                return { depth, range };
            });
    }
}
