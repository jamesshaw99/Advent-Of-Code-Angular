/**
 * Computes the greatest common divisor via the Euclidean algorithm.
 * @param a First integer (sign ignored).
 * @param b Second integer (sign ignored).
 * @returns The greatest common divisor of `a` and `b`.
 */
export function gcd(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b !== 0) {
    [a, b] = [b, a % b];
  }
  return a;
}

/**
 * Computes the least common multiple via `|a*b| / gcd(a, b)`.
 * @param a First integer.
 * @param b Second integer.
 * @returns The least common multiple of `a` and `b`.
 */
export function lcm(a: number, b: number): number {
  return Math.abs(a * b) / gcd(a, b);
}

/**
 * Computes the least common multiple of a list of integers by folding {@link lcm}
 * across them.
 * @param numbers Non-empty list of integers.
 * @returns The least common multiple of every value in `numbers`.
 */
export function lcmAll(numbers: number[]): number {
  return numbers.reduce((acc, n) => lcm(acc, n));
}
