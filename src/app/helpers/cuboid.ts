export interface Cuboid {
  x1: number;
  x2: number;
  y1: number;
  y2: number;
  z1: number;
  z2: number;
}

export function intersectCuboid(a: Cuboid, b: Cuboid): Cuboid | null {
  const x1 = Math.max(a.x1, b.x1);
  const x2 = Math.min(a.x2, b.x2);
  const y1 = Math.max(a.y1, b.y1);
  const y2 = Math.min(a.y2, b.y2);
  const z1 = Math.max(a.z1, b.z1);
  const z2 = Math.min(a.z2, b.z2);

  if (x1 > x2 || y1 > y2 || z1 > z2) return null;

  return { x1, x2, y1, y2, z1, z2 };
}

export function volume(c: Cuboid): number {
  return (c.x2 - c.x1 + 1) * (c.y2 - c.y1 + 1) * (c.z2 - c.z1 + 1);
}
