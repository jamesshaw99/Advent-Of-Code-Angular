import { day } from "../../helpers/day";

interface Position {
    row: number;
    col: number;
}

export class year2017day19 extends day {
    override title = "A Series of Tubes";

    override part1(): string {
        return `Letters encountered along the path: ${this.walk().letters}`;
    }

    override part2(): string {
        return `Total steps taken along the path: ${this.walk().steps}`;
    }

    private charAt(position: Position): string {
        return this.input[position.row]?.[position.col] ?? ' ';
    }

    private walk(): { letters: string; steps: number } {
        const startCol = this.input[0].indexOf('|');
        let position: Position = { row: 0, col: startCol };
        let direction: Position = { row: 1, col: 0 };
        let letters = '';
        let steps = 0;

        while (this.charAt(position) !== ' ') {
            steps++;
            const current = this.charAt(position);

            if (/[A-Z]/.test(current)) {
                letters += current;
            }

            if (current === '+') {
                direction = this.chooseTurn(position, direction);
            }

            position = { row: position.row + direction.row, col: position.col + direction.col };
        }

        return { letters, steps };
    }

    private chooseTurn(position: Position, direction: Position): Position {
        const perpendicular =
            direction.row !== 0
                ? [
                      { row: 0, col: -1 },
                      { row: 0, col: 1 },
                  ]
                : [
                      { row: -1, col: 0 },
                      { row: 1, col: 0 },
                  ];

        for (const candidate of perpendicular) {
            const next = { row: position.row + candidate.row, col: position.col + candidate.col };
            if (this.charAt(next) !== ' ') return candidate;
        }

        return direction;
    }
}
