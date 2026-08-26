import { add3, manhattan3, ROTATIONS_24, sub3 } from '../vector3';

describe('vector3', () => {
  describe('add3', () => {
    it('adds two points component-wise', () => {
      // Arrange
      const a = { x: 1, y: 2, z: 3 };
      const b = { x: 10, y: 20, z: 30 };

      // Act
      const result = add3(a, b);

      // Assert
      expect(result).toEqual({ x: 11, y: 22, z: 33 });
    });
  });

  describe('sub3', () => {
    it('subtracts one point from another component-wise', () => {
      // Arrange
      const a = { x: 10, y: 20, z: 30 };
      const b = { x: 1, y: 2, z: 3 };

      // Act
      const result = sub3(a, b);

      // Assert
      expect(result).toEqual({ x: 9, y: 18, z: 27 });
    });
  });

  describe('manhattan3', () => {
    it('computes the sum of absolute component differences', () => {
      // Arrange
      const a = { x: 1105, y: -1205, z: 1229 };
      const b = { x: -92, y: -2380, z: -20 };

      // Act
      const result = manhattan3(a, b);

      // Assert
      expect(result).toBe(3621);
    });
  });

  describe('ROTATIONS_24', () => {
    it('contains exactly the 24 proper rotations of a cube', () => {
      // Arrange
      const point = { x: 1, y: 2, z: 3 };

      // Act
      const rotated = ROTATIONS_24.map(rotate => rotate(point));
      const unique = new Set(rotated.map(p => `${p.x},${p.y},${p.z}`));

      // Assert
      expect(ROTATIONS_24.length).toBe(24);
      expect(unique.size).toBe(24);
    });

    it('preserves vector length for every rotation', () => {
      // Arrange
      const point = { x: 1, y: 2, z: 3 };
      const originalLengthSquared = point.x ** 2 + point.y ** 2 + point.z ** 2;

      // Act
      const lengths = ROTATIONS_24.map(rotate => {
        const p = rotate(point);
        return p.x ** 2 + p.y ** 2 + p.z ** 2;
      });

      // Assert
      expect(lengths.every(length => length === originalLengthSquared)).toBe(true);
    });
  });
});
