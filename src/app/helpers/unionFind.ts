/**
 * Disjoint-set (union-find) structure over integer elements `0..n-1`, using path
 * compression on `find` and union-by-size on `union` to keep both operations near
 * constant time even for large numbers of merges.
 */
export class UnionFind {
    private parent: number[];
    private size: number[];

    /**
     * @param n Number of elements, initially each in its own singleton set.
     */
    constructor(n: number) {
        this.parent = Array.from({ length: n }, (_, i) => i);
        this.size = Array(n).fill(1);
    }

    /**
     * Finds the representative (root) of the set containing `x`, flattening the path
     * to that root along the way so future lookups are faster.
     * @param x Element to look up.
     * @returns The root element identifying `x`'s set.
     */
    find(x: number): number {
        if (this.parent[x] !== x) {
            this.parent[x] = this.find(this.parent[x]);
        }
        return this.parent[x];
    }

    /**
     * Merges the sets containing `x` and `y`, attaching the smaller set's root to the
     * larger set's root to keep the resulting tree shallow.
     * @param x First element.
     * @param y Second element.
     * @returns `true` if the sets were distinct and have now been merged, `false` if
     * `x` and `y` were already in the same set.
     */
    union(x: number, y: number): boolean {
        const rootX = this.find(x);
        const rootY = this.find(y);

        if (rootX === rootY) {
            return false;
        }

        if (this.size[rootX] < this.size[rootY]) {
            this.parent[rootX] = rootY;
            this.size[rootY] += this.size[rootX];
        } else {
            this.parent[rootY] = rootX;
            this.size[rootX] += this.size[rootY];
        }

        return true;
    }

    getComponentSizes(): number[] {
        const roots = new Map<number, number>();
        
        for (let i = 0; i < this.parent.length; i++) {
            const root = this.find(i);
            roots.set(root, this.size[root]);
        }

        return Array.from(roots.values());
    }
}