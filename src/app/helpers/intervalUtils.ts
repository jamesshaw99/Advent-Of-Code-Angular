/**
 * Sorts closed integer intervals by start and merges any that overlap or touch,
 * collapsing them into the smallest set of disjoint intervals covering the same range.
 * @param intervals Closed `[start, end]` intervals in any order.
 * @returns The merged, start-sorted intervals.
 */
export function mergeIntervals(intervals: [number, number][]): [number, number][] {
  if (intervals.length === 0) {
    return [];
  }

  const sorted = [...intervals].sort((a, b) => a[0] - b[0]);
  const merged: [number, number][] = [sorted[0]];

  for (const [start, end] of sorted.slice(1)) {
    const last = merged[merged.length - 1];
    if (start <= last[1] + 1) {
      last[1] = Math.max(last[1], end);
    } else {
      merged.push([start, end]);
    }
  }

  return merged;
}
