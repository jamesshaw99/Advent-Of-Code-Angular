import { day } from '../../helpers/day';

const SQUARE_KEYPAD = [
  ['1', '2', '3'],
  ['4', '5', '6'],
  ['7', '8', '9'],
];

const DIAMOND_KEYPAD = [
  [null, null, '1', null, null],
  [null, '2', '3', '4', null],
  ['5', '6', '7', '8', '9'],
  [null, 'A', 'B', 'C', null],
  [null, null, 'D', null, null],
];

const MOVES: Record<string, [number, number]> = {
  U: [-1, 0],
  D: [1, 0],
  L: [0, -1],
  R: [0, 1],
};

export class year2016day2 extends day {
  override title = 'Bathroom Security';

  override part1(): string {
    return `Bathroom code: ${this.findCode(SQUARE_KEYPAD)}`;
  }

  override part2(): string {
    return `Bathroom code with the actual keypad: ${this.findCode(DIAMOND_KEYPAD)}`;
  }

  private findCode(keypad: (string | null)[][]): string {
    let row = keypad.findIndex(line => line.includes('5'));
    let col = keypad[row].indexOf('5');
    let code = '';

    for (const line of this.input) {
      for (const move of line) {
        const [dRow, dCol] = MOVES[move];
        const nextRow = row + dRow;
        const nextCol = col + dCol;
        if (
          nextRow >= 0 &&
          nextRow < keypad.length &&
          nextCol >= 0 &&
          nextCol < keypad[nextRow].length &&
          keypad[nextRow][nextCol] !== null
        ) {
          row = nextRow;
          col = nextCol;
        }
      }
      code += keypad[row][col];
    }

    return code;
  }
}
