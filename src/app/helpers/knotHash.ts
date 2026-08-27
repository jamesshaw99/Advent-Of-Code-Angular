export interface KnotHashState {
  list: number[];
  position: number;
  skip: number;
}

/**
 * Runs one round of the knot-hash "twist" over `list`: for each length, reverses that
 * many elements starting at the current (circular) position, then advances the position
 * by `length + skip` and increments `skip`. `position`/`skip` carry across rounds so a
 * multi-round hash can be built by chaining calls with the previous round's returned state.
 * @param lengths Reversal lengths to apply in order.
 * @param list Circular list to twist; not mutated.
 * @param position Current position before this round.
 * @param skip Current skip size before this round.
 * @returns The twisted list plus the position/skip to carry into the next round.
 */
export function knotHashRound(lengths: number[], list: number[], position: number, skip: number): KnotHashState {
  const size = list.length;
  const result = [...list];
  let pos = position;
  let currentSkip = skip;

  for (const length of lengths) {
    for (let i = 0; i < Math.floor(length / 2); i++) {
      const a = (pos + i) % size;
      const b = (pos + length - 1 - i) % size;
      [result[a], result[b]] = [result[b], result[a]];
    }

    pos = (pos + length + currentSkip) % size;
    currentSkip++;
  }

  return { list: result, position: pos, skip: currentSkip };
}

/**
 * Computes the full AoC 2017 knot hash of `input`: the input's ASCII codes plus the fixed
 * suffix `17, 31, 73, 47, 23` are used as lengths for 64 rounds over a `0..listSize-1`
 * list, then the resulting sparse list is XOR-folded 16 numbers at a time into a dense
 * hash, rendered as lowercase hex.
 * @param input Raw string to hash.
 * @param listSize Size of the circular list (256 for the real puzzle).
 * @returns The dense hash as a lowercase hex string.
 */
export function fullKnotHash(input: string, listSize = 256): string {
  const lengths = Array.from(input)
    .map(char => char.charCodeAt(0))
    .concat([17, 31, 73, 47, 23]);

  let list = Array.from({ length: listSize }, (_, i) => i);
  let position = 0;
  let skip = 0;

  for (let round = 0; round < 64; round++) {
    const state = knotHashRound(lengths, list, position, skip);
    list = state.list;
    position = state.position;
    skip = state.skip;
  }

  const denseHash: number[] = [];
  for (let i = 0; i < listSize; i += 16) {
    denseHash.push(list.slice(i, i + 16).reduce((xorSoFar, value) => xorSoFar ^ value, 0));
  }

  return denseHash.map(byte => byte.toString(16).padStart(2, '0')).join('');
}
