export function hexToBits(hex: string): string {
  return [...hex].map(char => parseInt(char, 16).toString(2).padStart(4, '0')).join('');
}

export class BitReader {
  private position = 0;

  constructor(private readonly bits: string) {}

  get remaining(): number {
    return this.bits.length - this.position;
  }

  readBits(count: number): number {
    const slice = this.bits.slice(this.position, this.position + count);
    this.position += count;
    return parseInt(slice, 2);
  }
}
