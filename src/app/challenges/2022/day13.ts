import { day } from "../../helpers/day";

type Packet = number | Packet[];

export class year2022day13 extends day {
  override title = "Distress Signal";
    override part1(): string {
        const pairs = this.parsePairs();
        const sum = pairs.reduce((acc, [left, right], index) => {
            return this.compare(left, right) < 0 ? acc + (index + 1) : acc;
        }, 0);

        return `Sum of ordered pair indices: ${sum}`;
    }

    override part2(): string {
        const dividerA: Packet = [[2]];
        const dividerB: Packet = [[6]];

        const packets = this.input
            .filter((line) => line.trim().length > 0)
            .map((line) => JSON.parse(line) as Packet);

        packets.push(dividerA, dividerB);
        packets.sort((a, b) => this.compare(a, b));

        const indexA = packets.indexOf(dividerA) + 1;
        const indexB = packets.indexOf(dividerB) + 1;

        return `Decoder key: ${indexA * indexB}`;
    }

    private compare(left: Packet, right: Packet): number {
        if (typeof left === 'number' && typeof right === 'number') {
            return left - right;
        }

        const leftList = typeof left === 'number' ? [left] : left;
        const rightList = typeof right === 'number' ? [right] : right;

        for (let i = 0; i < Math.min(leftList.length, rightList.length); i++) {
            const result = this.compare(leftList[i], rightList[i]);
            if (result !== 0) {
                return result;
            }
        }

        return leftList.length - rightList.length;
    }

    private parsePairs(): [Packet, Packet][] {
        return this.input.join('\n').split('\n\n').map((block) => {
            const [left, right] = block.split('\n');
            return [JSON.parse(left), JSON.parse(right)];
        });
    }
}
