export interface Point3 {
  x: number;
  y: number;
  z: number;
}

export function add3(a: Point3, b: Point3): Point3 {
  return { x: a.x + b.x, y: a.y + b.y, z: a.z + b.z };
}

export function sub3(a: Point3, b: Point3): Point3 {
  return { x: a.x - b.x, y: a.y - b.y, z: a.z - b.z };
}

export function manhattan3(a: Point3, b: Point3): number {
  return Math.abs(a.x - b.x) + Math.abs(a.y - b.y) + Math.abs(a.z - b.z);
}

function permutationsOf3(indices: number[]): number[][] {
  if (indices.length <= 1) return [indices];

  const result: number[][] = [];
  indices.forEach((item, i) => {
    const rest = [...indices.slice(0, i), ...indices.slice(i + 1)];
    for (const perm of permutationsOf3(rest)) {
      result.push([item, ...perm]);
    }
  });
  return result;
}

function permutationSign(perm: number[]): number {
  let sign = 1;
  for (let i = 0; i < perm.length; i++) {
    for (let j = i + 1; j < perm.length; j++) {
      if (perm[i] > perm[j]) sign *= -1;
    }
  }
  return sign;
}

/**
 * Builds every axis-aligned 3D rotation as `output[i] = signs[i] * input[axisPermutation[i]]`.
 * A permutation of the 3 axes combined with a choice of sign per axis gives 48 candidate
 * transforms; keeping only those whose matrix determinant is +1 (proper rotations, no
 * reflections) leaves exactly the 24 rotations of a cube.
 */
function buildRotations24(): ((p: Point3) => Point3)[] {
  const rotations: ((p: Point3) => Point3)[] = [];

  for (const perm of permutationsOf3([0, 1, 2])) {
    const permSign = permutationSign(perm);

    for (const sx of [1, -1]) {
      for (const sy of [1, -1]) {
        for (const sz of [1, -1]) {
          if (permSign * sx * sy * sz !== 1) continue;

          const signs = [sx, sy, sz];
          rotations.push((p: Point3): Point3 => {
            const values = [p.x, p.y, p.z];
            return {
              x: signs[0] * values[perm[0]],
              y: signs[1] * values[perm[1]],
              z: signs[2] * values[perm[2]],
            };
          });
        }
      }
    }
  }

  return rotations;
}

export const ROTATIONS_24: ((p: Point3) => Point3)[] = buildRotations24();
