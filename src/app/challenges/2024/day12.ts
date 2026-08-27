import { day } from '../../helpers/day';
import { ORTHOGONAL_DIRECTIONS, gridNeighbors, inBounds, parseCharGrid } from '../../helpers/grid';
import { bfs } from '../../helpers/graphSearch';

interface Region {
  plantType: string;
  cells: Set<string>;
  area: number;
}

interface RegionMetrics {
  area: number;
  perimeter: number;
  sides: number;
}

export class year2024day12 extends day {
  override title = "Garden Groups";
  directions: readonly [number, number][] = ORTHOGONAL_DIRECTIONS;
  grid: string[][] = [];
  rows = 0;
  cols = 0;
  visited: boolean[][] = [];

  metrics: RegionMetrics[] = [];

  public override preChallenge(): void {
    this.grid = parseCharGrid(this.input);
    this.rows = this.grid.length;
    this.cols = this.grid[0].length;
    this.visited = Array(this.rows)
      .fill(null)
      .map(() => Array(this.cols).fill(false));

    const regions = this.findAllRegions();
    for (const region of regions) {
      const metrics = this.calculateRegionMetrics(region);
      this.metrics.push(metrics);
    }
  }

  public override part1(): string {
    const totalCost = this.metrics.reduce((sum, region) => {
      return sum + region.area * region.perimeter;
    }, 0);

    return `Total price of fencing for all regions: ${totalCost}`;
  }

  public override part2(): string {
    const totalCost = this.metrics.reduce((sum, region) => {
      return sum + region.area * region.sides;
    }, 0);

    return `Total price of fencing for all regions: ${totalCost}`;
  }

  findAllRegions(): Region[] {
    const visited = Array(this.rows)
      .fill(null)
      .map(() => Array(this.cols).fill(false));
    const regions: Region[] = [];

    for (let row = 0; row < this.rows; row++) {
      for (let col = 0; col < this.cols; col++) {
        if (!visited[row][col]) {
          const region = this.floodFillRegion(row, col, visited);
          regions.push(region);
        }
      }
    }

    return regions;
  }

  floodFillRegion(
    startRow: number,
    startCol: number,
    visited: boolean[][]
  ): Region {
    const plantType = this.grid[startRow][startCol];

    const componentNodes = bfs<[number, number]>(
      [startRow, startCol],
      ([row, col]) => `${row},${col}`,
      ([row, col]) =>
        gridNeighbors(row, col, this.rows, this.cols, this.directions).filter(
          ([nr, nc]) => this.grid[nr][nc] === plantType
        )
    );

    const cells = new Set<string>();
    for (const { node: [row, col] } of componentNodes.values()) {
      visited[row][col] = true;
      cells.add(`${row},${col}`);
    }

    return {
      plantType,
      cells,
      area: cells.size,
    };
  }

  isValidCell(row: number, col: number): boolean {
    return inBounds(row, col, this.rows, this.cols);
  }

  calculatePerimeter(region: Region): number {
    let perimeter = 0;

    for (const cellKey of region.cells) {
      const [row, col] = cellKey.split(',').map(Number);

      for (const [dr, dc] of this.directions) {
        const adjRow = row + dr;
        const adjCol = col + dc;

        if (
          !this.isValidCell(adjRow, adjCol) ||
          this.grid[adjRow][adjCol] !== region.plantType
        ) {
          perimeter++;
        }
      }
    }

    return perimeter;
  }

  /**
   * Counts a region's sides by counting its corners instead (a polygon always has
   * equally many sides as corners). Every grid-line intersection touching the region
   * is checked once via {@link countCornersAtPoint}, so shared corners between cells
   * aren't double-counted.
   * @param region Region to measure.
   * @returns The number of distinct straight-line sides bounding the region.
   */
  calculateSides(region: Region): number {
    const cornerPoints = new Set<string>();
    let corners = 0;
    
    for (const cellKey of region.cells) {
      const [row, col] = cellKey.split(',').map(Number);
      
      for (let dr = 0; dr <= 1; dr++) {
        for (let dc = 0; dc <= 1; dc++) {
          cornerPoints.add(`${row + dr},${col + dc}`);
        }
      }
    }
    
    for (const cornerKey of cornerPoints) {
      const [cornerRow, cornerCol] = cornerKey.split(',').map(Number);
      corners += this.countCornersAtPoint(region, cornerRow, cornerCol);
    }
    
    return corners;
  }

  /**
   * Determines how many corners of the region meet at one grid-line intersection, by
   * examining the 2x2 block of cells around it: an intersection with exactly one or
   * three region cells present is always a single convex/concave corner, and one with
   * exactly two diagonally-opposite region cells is a "pinch point" contributing two
   * corners; two adjacent or zero/four region cells contribute none.
   * @param region Region being measured.
   * @param cornerRow Row of the grid-line intersection.
   * @param cornerCol Column of the grid-line intersection.
   * @returns The number of region corners meeting at this intersection (0, 1, or 2).
   */
  countCornersAtPoint(
    region: Region,
    cornerRow: number,
    cornerCol: number
  ): number {
    const cellsAroundCorner = [
      [cornerRow - 1, cornerCol - 1],
      [cornerRow - 1, cornerCol],
      [cornerRow, cornerCol - 1],
      [cornerRow, cornerCol],
    ];

    let regionCellsAtCorner = 0;
    const cellStates = cellsAroundCorner.map(([r, c]) => {
      const inRegion = region.cells.has(`${r},${c}`);
      if (inRegion) regionCellsAtCorner++;
      return inRegion;
    });

    if (regionCellsAtCorner === 1 || regionCellsAtCorner === 3) {
      return 1;
    } else if (regionCellsAtCorner === 2) {
      const [topLeft, topRight, bottomLeft, bottomRight] = cellStates;
      if ((topLeft && bottomRight) || (topRight && bottomLeft)) {
        return 2;
      }
    }

    return 0;
  }

  calculateRegionMetrics(region: Region): RegionMetrics {
    return {
      area: region.area,
      perimeter: this.calculatePerimeter(region),
      sides: this.calculateSides(region),
    };
  }
}
