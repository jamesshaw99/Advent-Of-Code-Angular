import { Cuboid, intersectCuboid, volume } from '../cuboid';

describe('cuboid', () => {
  describe('intersectCuboid', () => {
    it('returns the overlapping region when two cuboids intersect', () => {
      // Arrange
      const a: Cuboid = { x1: 0, x2: 10, y1: 0, y2: 10, z1: 0, z2: 10 };
      const b: Cuboid = { x1: 5, x2: 15, y1: 5, y2: 15, z1: 5, z2: 15 };

      // Act
      const result = intersectCuboid(a, b);

      // Assert
      expect(result).toEqual({ x1: 5, x2: 10, y1: 5, y2: 10, z1: 5, z2: 10 });
    });

    it('returns null when two cuboids do not overlap', () => {
      // Arrange
      const a: Cuboid = { x1: 0, x2: 1, y1: 0, y2: 1, z1: 0, z2: 1 };
      const b: Cuboid = { x1: 5, x2: 6, y1: 5, y2: 6, z1: 5, z2: 6 };

      // Act
      const result = intersectCuboid(a, b);

      // Assert
      expect(result).toBeNull();
    });

    it('returns a single-point cuboid when two cuboids only touch at an edge', () => {
      // Arrange
      const a: Cuboid = { x1: 0, x2: 5, y1: 0, y2: 5, z1: 0, z2: 5 };
      const b: Cuboid = { x1: 5, x2: 10, y1: 5, y2: 10, z1: 5, z2: 10 };

      // Act
      const result = intersectCuboid(a, b);

      // Assert
      expect(result).toEqual({ x1: 5, x2: 5, y1: 5, y2: 5, z1: 5, z2: 5 });
    });
  });

  describe('volume', () => {
    it('computes the number of integer points contained in the cuboid', () => {
      // Arrange
      const cuboid: Cuboid = { x1: 0, x2: 9, y1: 0, y2: 9, z1: 0, z2: 9 };

      // Act
      const result = volume(cuboid);

      // Assert
      expect(result).toBe(1000);
    });

    it('computes a volume of 1 for a single-point cuboid', () => {
      // Arrange
      const cuboid: Cuboid = { x1: 3, x2: 3, y1: 3, y2: 3, z1: 3, z2: 3 };

      // Act
      const result = volume(cuboid);

      // Assert
      expect(result).toBe(1);
    });
  });
});
