import { day } from "../../helpers/day";

export class year2023day15 extends day {
  override title = "Lens Library";
    override part1(): string {
        const total = this.buildSteps().reduce((sum, step) => sum + this.hash(step), 0);
        return `Sum of hashes: ${total}`;
    }

    override part2(): string {
        const boxes: { label: string; focalLength: number }[][] = Array.from({ length: 256 }, () => []);

        for (const step of this.buildSteps()) {
            if (step.endsWith('-')) {
                const label = step.slice(0, -1);
                const box = boxes[this.hash(label)];
                const index = box.findIndex(lens => lens.label === label);
                if (index !== -1) box.splice(index, 1);
            } else {
                const [label, focalLengthText] = step.split('=');
                const focalLength = Number(focalLengthText);
                const box = boxes[this.hash(label)];
                const existing = box.find(lens => lens.label === label);
                if (existing) {
                    existing.focalLength = focalLength;
                } else {
                    box.push({ label, focalLength });
                }
            }
        }

        const totalFocusingPower = boxes.reduce((sum, box, boxIndex) => {
            const boxPower = box.reduce((boxSum, lens, slotIndex) =>
                boxSum + (boxIndex + 1) * (slotIndex + 1) * lens.focalLength, 0);
            return sum + boxPower;
        }, 0);

        return `Total focusing power: ${totalFocusingPower}`;
    }

    private hash(text: string): number {
        let value = 0;
        for (const character of text) {
            value = (value + character.charCodeAt(0)) * 17 % 256;
        }
        return value;
    }

    private buildSteps(): string[] {
        return this.input[0].split(',');
    }
}
