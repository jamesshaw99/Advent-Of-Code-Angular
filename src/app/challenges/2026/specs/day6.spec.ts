import { year2026day6 } from '../day6';
import { Point } from '../../../models/point';

describe('2026 day 6', () => {
  let instance: year2026day6;
  const input: string[] = ['7-8', '6-9,8', '1-4,6', '5-7,6,2', '9-2,4', '3-1', '8-3'];

  beforeEach(() => {
    instance = new year2026day6();
    instance.input = input;
    instance.preChallenge();
  });

  describe('preChallenge', () => {
    it('should record every wire in both directions', () => {
      // Assert
      expect(instance.wires.size).toBe(9);
      expect([...instance.wires.get('6')!].sort()).toEqual(['1', '5', '8', '9']);
      expect([...instance.wires.get('4')!].sort()).toEqual(['1', '9']);
    });
  });

  describe('challenges', () => {
    it('should find the middle light in part 1', () => {
      // Act
      const result = instance.part1();

      // Assert
      expect(result).toBe('The light in the middle of the grid is 6');
    });
  });

  describe('place', () => {
    const exampleAnchors: [string, Point][] = [
      ['1', { x: 11, y: 20 }],
      ['2', { x: 10, y: 22 }],
      ['3', { x: 12, y: 20 }],
    ];

    it('should place light 7 using the example anchors', () => {
      // Act
      const result = instance.place('7', exampleAnchors);

      // Assert
      expect(result).toEqual({ x: 12, y: 22 });
    });

    it('should put each anchor light exactly on its target', () => {
      // Act
      const result = exampleAnchors.map(([id]) => instance.place(id, exampleAnchors));

      // Assert
      expect(result).toEqual(exampleAnchors.map(([, target]) => target));
    });

    it('should handle a grid that is scaled and turned at an angle', () => {
      // Arrange
      const anchors: [string, Point][] = [['4', { x: 0, y: 0 }], ['2', { x: 4, y: 6 }], ['3', { x: 6, y: -4 }]];

      // Act
      const result = instance.place('7', anchors);

      // Assert
      expect(result).toEqual({ x: 10, y: 2 });
    });
  });

  describe('gridCoordinates', () => {
    it('should give orthogonally wired lights coordinates one step apart', () => {
      // Act
      const result = instance.gridCoordinates();

      // Assert
      const middle = result.get('6')!;
      for (const neighbour of instance.wires.get('6')!) {
        const { x, y } = result.get(neighbour)!;
        expect(Math.abs(x - middle.x) + Math.abs(y - middle.y)).toBe(1);
      }
      expect(middle).toEqual({ x: 1, y: 1 });
    });
  });

  describe('corners', () => {
    it('should return the four lights with exactly two wires', () => {
      // Act
      const result = instance.corners();

      // Assert
      expect(result.sort()).toEqual(['2', '3', '4', '7']);
    });
  });

  describe('distancesFrom', () => {
    it('should measure steps along the wires from a corner', () => {
      // Act
      const result = instance.distancesFrom('4');

      // Assert
      expect(result.get('4')).toBe(0);
      expect(result.get('6')).toBe(2);
      expect(result.get('7')).toBe(4);
    });
  });

  describe('middleLight', () => {
    it('should find the middle of a 5x5 grid', () => {
      // Arrange
      const id = (row: number, col: number) => String(row * 5 + col + 100);
      instance.input = [];
      for (let row = 0; row < 5; row++) {
        for (let col = 0; col < 5; col++) {
          const neighbours = [];
          if (col < 4) {
            neighbours.push(id(row, col + 1));
          }
          if (row < 4) {
            neighbours.push(id(row + 1, col));
          }
          if (neighbours.length > 0) {
            instance.input.push(`${id(row, col)}-${neighbours.join(',')}`);
          }
        }
      }
      instance.preChallenge();

      // Act
      const result = instance.middleLight();

      // Assert
      expect(result).toBe(id(2, 2));
    });

    it('should return the only light of a 1x1 grid', () => {
      // Arrange
      instance.wires = new Map([['42', new Set<string>()]]);

      // Act
      const result = instance.middleLight();

      // Assert
      expect(result).toBe('42');
    });
  });
});
