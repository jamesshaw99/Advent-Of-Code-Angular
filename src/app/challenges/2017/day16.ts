import { day } from "../../helpers/day";

export class year2017day16 extends day {
    override title = "Permutation Promenade";

    override part1(): string {
        const startOrder = 'abcdefghijklmnop'.split('');
        const moves = this.input[0].split(',');
        return `Final program order after one dance: ${this.dance(startOrder, moves).join('')}`;
    }

    override part2(): string {
        const startOrder = 'abcdefghijklmnop'.split('');
        const moves = this.input[0].split(',');
        return `Final program order after 1 billion dances: ${this.danceNTimes(startOrder, moves, 1_000_000_000).join('')}`;
    }

    danceNTimes(startOrder: string[], moves: string[], times: number): string[] {
        const seen = new Map<string, number>();
        let current = startOrder;

        for (let i = 0; i < times; i++) {
            const key = current.join('');
            if (seen.has(key)) {
                const firstSeenIndex = seen.get(key)!;
                const cycleLength = i - firstSeenIndex;
                const remainder = (times - firstSeenIndex) % cycleLength;
                const target = firstSeenIndex + remainder;
                const targetKey = [...seen.entries()].find(([, index]) => index === target)?.[0];
                return targetKey ? targetKey.split('') : current;
            }
            seen.set(key, i);
            current = this.dance(current, moves);
        }

        return current;
    }

    dance(startOrder: string[], moves: string[]): string[] {
        let order = [...startOrder];

        for (const move of moves) {
            const type = move[0];
            const rest = move.slice(1);

            if (type === 's') {
                const n = Number(rest);
                order = [...order.slice(order.length - n), ...order.slice(0, order.length - n)];
            } else if (type === 'x') {
                const [a, b] = rest.split('/').map(Number);
                [order[a], order[b]] = [order[b], order[a]];
            } else if (type === 'p') {
                const [a, b] = rest.split('/');
                const indexA = order.indexOf(a);
                const indexB = order.indexOf(b);
                [order[indexA], order[indexB]] = [order[indexB], order[indexA]];
            }
        }

        return order;
    }
}
