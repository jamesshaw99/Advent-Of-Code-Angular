import { ORTHOGONAL_DIRECTIONS } from './grid';

export const PIPE_UP = 1;
export const PIPE_RIGHT = 2;
export const PIPE_DOWN = 4;
export const PIPE_LEFT = 8;

/**
 * The sides each pipe tile connects to, as a bitmask of `PIPE_UP`, `PIPE_RIGHT`, `PIPE_DOWN` and
 * `PIPE_LEFT`. The bits follow the order of {@link ORTHOGONAL_DIRECTIONS}, so the direction at
 * index `i` is the bit `1 << i`.
 */
export const PIPE_OPENINGS: Readonly<Record<string, number>> = {
  '|': PIPE_UP | PIPE_DOWN,
  '-': PIPE_LEFT | PIPE_RIGHT,
  F: PIPE_DOWN | PIPE_RIGHT,
  '7': PIPE_DOWN | PIPE_LEFT,
  L: PIPE_UP | PIPE_RIGHT,
  J: PIPE_UP | PIPE_LEFT,
};

export const PIPE_DIRECTIONS: readonly { bit: number; dRow: number; dCol: number }[] = ORTHOGONAL_DIRECTIONS.map(
  ([dRow, dCol], index) => ({ bit: 1 << index, dRow, dCol })
);

export function isPipe(tile: string): boolean {
  return Object.prototype.hasOwnProperty.call(PIPE_OPENINGS, tile);
}

export function pipeOpenings(tile: string): number {
  return isPipe(tile) ? PIPE_OPENINGS[tile] : 0;
}

export function pipeWithOpenings(openings: number): string | undefined {
  return Object.keys(PIPE_OPENINGS).find(tile => PIPE_OPENINGS[tile] === openings);
}

export function oppositeOpening(bit: number): number {
  return bit <= PIPE_RIGHT ? bit << 2 : bit >> 2;
}
