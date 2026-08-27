import { day } from "../../helpers/day";

interface Item {
    value: number;
}

const DECRYPTION_KEY = 811589153;

export class year2022day20 extends day {
  override title = "Grove Positioning System";
    override part1(): string {
        const items = this.parseItems();
        this.mix(items, 1);

        return `Sum of grove coordinates: ${this.groveCoordinateSum(items)}`;
    }

    override part2(): string {
        const items = this.parseItems().map((item) => ({ value: item.value * DECRYPTION_KEY }));
        this.mix(items, 10);

        return `Sum of grove coordinates: ${this.groveCoordinateSum(items)}`;
    }

    private mix(items: Item[], rounds: number): void {
        const order = [...items];

        for (let round = 0; round < rounds; round++) {
            for (const item of items) {
                const currentIndex = order.indexOf(item);
                order.splice(currentIndex, 1);

                const newIndex = ((currentIndex + item.value) % order.length + order.length) % order.length;
                order.splice(newIndex, 0, item);
            }
        }

        items.length = 0;
        items.push(...order);
    }

    private groveCoordinateSum(items: Item[]): number {
        const zeroIndex = items.findIndex((item) => item.value === 0);

        return [1000, 2000, 3000]
            .map((offset) => items[(zeroIndex + offset) % items.length].value)
            .reduce((sum, value) => sum + value, 0);
    }

    private parseItems(): Item[] {
        return this.input.map((line) => ({ value: Number(line) }));
    }
}
