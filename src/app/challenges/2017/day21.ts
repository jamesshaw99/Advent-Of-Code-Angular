import { day } from "../../helpers/day";

const START_PATTERN = ['.#.', '..#', '###'];

export class year2017day21 extends day {
    override title = "Fractal Art";

    override part1(): string {
        return `Lit pixels after 5 iterations: ${this.countAfterIterations(this.input, 5)}`;
    }

    override part2(): string {
        return `Lit pixels after 18 iterations: ${this.countAfterIterations(this.input, 18)}`;
    }

    /**
     * Materializes the grid directly rather than tracking block frequencies: whenever the
     * total size is regrouped into 2x2 blocks, the new block boundaries can fall in the
     * middle of an old 3x3 block from the previous round (e.g. a 6x6 image built from two
     * 3x3 blocks must, per the puzzle's own rule, be split into a 3x3 arrangement of 2x2
     * blocks that straddle the seam between them). A frequency map that only tracks pattern
     * counts loses that positional information and silently produces the wrong pixel count
     * once this happens; the grid only grows to 2187x2187 by iteration 18, small enough that
     * materializing it directly is both correct and fast.
     */
    countAfterIterations(rules: string[], iterations: number): number {
        const ruleMap = this.buildRuleMap(rules);
        const cache = new Map<string, string>();
        let grid = START_PATTERN;

        for (let i = 0; i < iterations; i++) {
            grid = this.enhance(grid, ruleMap, cache);
        }

        return grid.reduce((sum, row) => sum + Array.from(row).filter(char => char === '#').length, 0);
    }

    private enhance(grid: string[], ruleMap: Map<string, string>, cache: Map<string, string>): string[] {
        const size = grid.length;
        const blockSize = size % 2 === 0 ? 2 : 3;
        const blocksPerSide = size / blockSize;
        const newBlockSize = blockSize + 1;
        const newSize = blocksPerSide * newBlockSize;
        const newGrid: string[][] = Array.from({ length: newSize }, () => new Array<string>(newSize));

        for (let blockRow = 0; blockRow < blocksPerSide; blockRow++) {
            for (let blockCol = 0; blockCol < blocksPerSide; blockCol++) {
                const block: string[] = [];
                for (let r = 0; r < blockSize; r++) {
                    const row = grid[blockRow * blockSize + r];
                    block.push(row.slice(blockCol * blockSize, blockCol * blockSize + blockSize));
                }

                const replacement = this.resolveReplacement(block.join('/'), ruleMap, cache).split('/');
                for (let r = 0; r < newBlockSize; r++) {
                    for (let c = 0; c < newBlockSize; c++) {
                        newGrid[blockRow * newBlockSize + r][blockCol * newBlockSize + c] = replacement[r][c];
                    }
                }
            }
        }

        return newGrid.map(row => row.join(''));
    }

    private resolveReplacement(pattern: string, ruleMap: Map<string, string>, cache: Map<string, string>): string {
        const cached = cache.get(pattern);
        if (cached !== undefined) return cached;

        for (const orientation of this.allOrientations(pattern.split('/'))) {
            const key = orientation.join('/');
            const replacement = ruleMap.get(key);
            if (replacement !== undefined) {
                cache.set(pattern, replacement);
                return replacement;
            }
        }

        throw new Error(`No rule found for pattern ${pattern}`);
    }

    private buildRuleMap(rules: string[]): Map<string, string> {
        const ruleMap = new Map<string, string>();
        for (const line of rules) {
            const [from, to] = line.split(' => ');
            ruleMap.set(from, to);
        }
        return ruleMap;
    }

    private allOrientations(pattern: string[]): string[][] {
        const orientations: string[][] = [];
        let current = pattern;

        for (let i = 0; i < 4; i++) {
            orientations.push(current);
            current = this.rotate(current);
        }

        current = this.flip(pattern);
        for (let i = 0; i < 4; i++) {
            orientations.push(current);
            current = this.rotate(current);
        }

        return orientations;
    }

    private rotate(pattern: string[]): string[] {
        const size = pattern.length;
        const rotated: string[] = [];
        for (let col = 0; col < size; col++) {
            let row = '';
            for (let r = size - 1; r >= 0; r--) {
                row += pattern[r][col];
            }
            rotated.push(row);
        }
        return rotated;
    }

    private flip(pattern: string[]): string[] {
        return pattern.map(row => row.split('').reverse().join(''));
    }
}
