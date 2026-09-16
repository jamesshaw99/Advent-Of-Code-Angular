import { day } from '../../helpers/day';

class Deque<T> {
  private items: T[] = [];
  private head = 0;

  get length(): number {
    return this.items.length - this.head;
  }

  pushBack(item: T): void {
    this.items.push(item);
  }

  popFront(): T {
    const item = this.items[this.head++];
    if (this.head > this.items.length >> 1 && this.head > 1024) {
      this.items = this.items.slice(this.head);
      this.head = 0;
    }
    return item;
  }

  popBack(): T {
    return this.items.pop() as T;
  }
}

/**
 * Solves the "steal from the next elf" variant with the standard Josephus closed form:
 * writing `n` as `2^k + l` (l < 2^k), the winner is `2l + 1`.
 */
function winnerStealingFromNext(elfCount: number): number {
  const highestPowerOfTwo = 2 ** Math.floor(Math.log2(elfCount));
  return 2 * (elfCount - highestPowerOfTwo) + 1;
}

/**
 * Solves the "steal from directly across the circle" variant in O(n) using two deques: `left`
 * holds the current elf and those ahead of them, `right` holds the rest of the circle in
 * order. The across-victim is always at the boundary between the two: the front of `right`
 * when the deques are equal length, or the back of `left` when `left` is one longer (odd
 * circle size). After each theft, the current elf rotates to the back of `right`, and the
 * deques are rebalanced to keep that invariant.
 */
function winnerStealingAcross(elfCount: number): number {
  const left = new Deque<number>();
  const right = new Deque<number>();
  const mid = Math.ceil(elfCount / 2);

  for (let i = 1; i <= mid; i++) {
    left.pushBack(i);
  }
  for (let i = mid + 1; i <= elfCount; i++) {
    right.pushBack(i);
  }

  while (left.length + right.length > 1) {
    if (left.length > right.length) {
      left.popBack();
    } else {
      right.popFront();
    }

    right.pushBack(left.popFront());

    if (right.length > left.length) {
      left.pushBack(right.popFront());
    }
  }

  return left.length > 0 ? left.popFront() : right.popFront();
}

export class year2016day19 extends day {
  override title = 'An Elephant Named Joseph';

  override part1(): string {
    return `Elf that gets all the presents: ${winnerStealingFromNext(Number(this.input[0]))}`;
  }

  override part2(): string {
    return `Elf that gets all the presents when stealing from across the circle: ${winnerStealingAcross(Number(this.input[0]))}`;
  }
}
