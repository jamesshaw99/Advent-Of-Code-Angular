import { day } from '../../helpers/day';

type Cell = [number, number];

interface Region {
  width: number;
  length: number;
  counts: number[];
}

interface Placement {
  shapeIndex: number;
  cells: number[];
}

export class year2025day12 extends day {
  override title = "Christmas Tree Farm";
  shapeCells = new Map<number, Cell[]>();
  shapeOrientations = new Map<number, Cell[][]>();
  regions: Region[] = [];
  maxShapeDim = 0;

  override preChallenge(): void {
    this.shapeCells = new Map();
    this.shapeOrientations = new Map();
    this.regions = [];
    this.maxShapeDim = 0;

    let i = 0;
    while (i < this.input.length) {
      const line = this.input[i];

      if (line.trim() === '') {
        i++;
        continue;
      }

      const shapeMatch = line.match(/^(\d+):$/);
      if (shapeMatch) {
        const shapeIndex = Number(shapeMatch[1]);
        i++;

        const cells: Cell[] = [];
        let row = 0;
        while (i < this.input.length && this.input[i].trim() !== '') {
          const rowStr = this.input[i];
          for (let col = 0; col < rowStr.length; col++) {
            if (rowStr[col] === '#') {
              cells.push([row, col]);
            }
          }
          row++;
          i++;
        }

        this.shapeCells.set(shapeIndex, cells);
        this.shapeOrientations.set(shapeIndex, this.generateOrientations(cells));

        const shapeRows = Math.max(...cells.map(cell => cell[0])) + 1;
        const shapeCols = Math.max(...cells.map(cell => cell[1])) + 1;
        this.maxShapeDim = Math.max(this.maxShapeDim, shapeRows, shapeCols);
        continue;
      }

      const regionMatch = line.match(/^(\d+)x(\d+):\s*(.*)$/);
      if (regionMatch) {
        const width = Number(regionMatch[1]);
        const length = Number(regionMatch[2]);
        const counts = regionMatch[3].trim().split(/\s+/).map(Number);
        this.regions.push({ width, length, counts });
        i++;
        continue;
      }

      i++;
    }
  }

  override part1(): string {
    let fitCount = 0;
    for (const region of this.regions) {
      if (this.canFitRegion(region)) {
        fitCount++;
      }
    }

    return `The number of regions that can fit all their presents is: ${fitCount}`;
  }

  override part2(): string | Promise<string> {
    return 'free star'
  }

  canFitRegion(region: Region): boolean {
    const pieces: number[] = [];
    region.counts.forEach((count, shapeIndex) => {
      for (let n = 0; n < count; n++) {
        pieces.push(shapeIndex);
      }
    });

    const totalCells = pieces.reduce((sum, shapeIndex) => sum + this.shapeCells.get(shapeIndex)!.length, 0);
    const area = region.width * region.length;
    if (totalCells > area) {
      return false;
    }

    const boxesAvailable = Math.floor(region.width / this.maxShapeDim) * Math.floor(region.length / this.maxShapeDim);
    if (pieces.length <= boxesAvailable) {
      return true;
    }

    const placementsByShape = this.buildPlacements(region.width, region.length);
    const grid = new Uint8Array(area);

    return this.tryFill(grid, pieces, totalCells, area, placementsByShape);
  }

  buildPlacements(width: number, length: number): Map<number, Placement[]> {
    const placementsByShape = new Map<number, Placement[]>();

    for (const [shapeIndex, orientations] of this.shapeOrientations) {
      const placements: Placement[] = [];

      for (const orientation of orientations) {
        const maxR = Math.max(...orientation.map(cell => cell[0]));
        const maxC = Math.max(...orientation.map(cell => cell[1]));

        for (let r = 0; r <= length - 1 - maxR; r++) {
          for (let c = 0; c <= width - 1 - maxC; c++) {
            const cells = orientation.map(([pr, pc]) => (pr + r) * width + (pc + c));
            placements.push({ shapeIndex, cells });
          }
        }
      }

      placementsByShape.set(shapeIndex, placements);
    }

    return placementsByShape;
  }

  tryFill(grid: Uint8Array, pieces: number[], remainingCells: number, undecidedCount: number, placementsByShape: Map<number, Placement[]>): boolean {
    if (pieces.length === 0) {
      return true;
    }

    if (remainingCells > undecidedCount) {
      return false;
    }

    const distinctShapes = Array.from(new Set(pieces));
    const optionsByCell = new Map<number, Placement[]>();

    for (const shapeIndex of distinctShapes) {
      for (const placement of placementsByShape.get(shapeIndex)!) {
        if (this.canPlace(grid, placement.cells)) {
          for (const cell of placement.cells) {
            let options = optionsByCell.get(cell);
            if (!options) {
              options = [];
              optionsByCell.set(cell, options);
            }
            options.push(placement);
          }
        }
      }
    }

    let bestCell = -1;
    let bestOptions: Placement[] = [];
    let bestCount = Infinity;

    for (let cell = 0; cell < grid.length; cell++) {
      if (grid[cell] !== 0) {
        continue;
      }

      const options = optionsByCell.get(cell) ?? [];
      if (options.length < bestCount) {
        bestCount = options.length;
        bestCell = cell;
        bestOptions = options;
        if (bestCount === 0) {
          break;
        }
      }
    }

    if (bestCell === -1) {
      return false;
    }

    if (bestCount === 0) {
      grid[bestCell] = 2;
      const result = this.tryFill(grid, pieces, remainingCells, undecidedCount - 1, placementsByShape);
      grid[bestCell] = 0;
      return result;
    }

    for (const placement of bestOptions) {
      this.setCells(grid, placement.cells, 1);
      const removeAt = pieces.indexOf(placement.shapeIndex);
      const remainingPieces = pieces.slice(0, removeAt).concat(pieces.slice(removeAt + 1));

      if (this.tryFill(grid, remainingPieces, remainingCells - placement.cells.length, undecidedCount - placement.cells.length, placementsByShape)) {
        return true;
      }

      this.setCells(grid, placement.cells, 0);
    }

    grid[bestCell] = 2;
    if (this.tryFill(grid, pieces, remainingCells, undecidedCount - 1, placementsByShape)) {
      return true;
    }
    grid[bestCell] = 0;

    return false;
  }

  canPlace(grid: Uint8Array, cells: number[]): boolean {
    return cells.every(cell => grid[cell] === 0);
  }

  setCells(grid: Uint8Array, cells: number[], value: number): void {
    for (const cell of cells) {
      grid[cell] = value;
    }
  }

  generateOrientations(cells: Cell[]): Cell[][] {
    const seen = new Set<string>();
    const orientations: Cell[][] = [];

    for (const base of [cells, this.reflect(cells)]) {
      let rotated = base;
      for (let n = 0; n < 4; n++) {
        const normalized = this.normalize(rotated);
        const key = JSON.stringify(normalized);
        if (!seen.has(key)) {
          seen.add(key);
          orientations.push(normalized);
        }
        rotated = this.rotate90(rotated);
      }
    }

    return orientations;
  }

  rotate90(cells: Cell[]): Cell[] {
    return cells.map(([r, c]) => [c, -r] as Cell);
  }

  reflect(cells: Cell[]): Cell[] {
    return cells.map(([r, c]) => [r, -c] as Cell);
  }

  normalize(cells: Cell[]): Cell[] {
    const minR = Math.min(...cells.map(c => c[0]));
    const minC = Math.min(...cells.map(c => c[1]));
    return cells
      .map(([r, c]) => [r - minR, c - minC] as Cell)
      .sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  }
}
