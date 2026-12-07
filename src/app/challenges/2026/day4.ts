import { day } from '../../helpers/day';

export class year2026day4 extends day {
  override title = 'Perilous Pier';
  readonly UNKNOWN = '?';
  barcodes: string[] = [];

  override preChallenge(): void {
    this.barcodes = this.input.map(line => line.trim()).filter(line => line.length > 0);
  }

  override part1(): string {
    const total = this.barcodes.reduce((sum, barcode) => sum + this.minimumInstructions(barcode), 0);
    return `The barcodes need ${total} instructions in total`;
  }

  override part2(): string {
    return `The single barcode needs ${this.minimumInstructions(this.barcodes.join(''))} instructions`;
  }

  /**
   * The printer repeats its instructions, so a barcode can be printed from `period` instructions
   * exactly when every position with the same index modulo `period` agrees on its known colour.
   * Periods are tried from 1 upwards; the barcode's full length always works. Only the known
   * positions are checked, and one slot buffer is shared across periods by stamping each slot
   * with the period that last wrote it, so a clash ends a period's check without any reset cost.
   */
  minimumInstructions(barcode: string): number {
    const knownIndexes: number[] = [];
    const knownColours: string[] = [];
    for (let index = 0; index < barcode.length; index++) {
      if (barcode[index] !== this.UNKNOWN) {
        knownIndexes.push(index);
        knownColours.push(barcode[index]);
      }
    }

    const slotColours = new Array<string>(barcode.length);
    const slotStamps = new Int32Array(barcode.length);

    for (let period = 1; period < barcode.length; period++) {
      if (this.fitsPeriod(knownIndexes, knownColours, period, slotColours, slotStamps)) {
        return period;
      }
    }
    return Math.max(1, barcode.length);
  }

  fitsPeriod(
    knownIndexes: number[],
    knownColours: string[],
    period: number,
    slotColours: string[] = new Array<string>(period),
    slotStamps: Int32Array = new Int32Array(period),
  ): boolean {
    for (let known = 0; known < knownIndexes.length; known++) {
      const slot = knownIndexes[known] % period;
      if (slotStamps[slot] !== period) {
        slotStamps[slot] = period;
        slotColours[slot] = knownColours[known];
      } else if (slotColours[slot] !== knownColours[known]) {
        return false;
      }
    }

    return true;
  }
}
