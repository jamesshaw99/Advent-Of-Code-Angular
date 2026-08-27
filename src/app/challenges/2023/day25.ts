import { day } from "../../helpers/day";

export class year2023day25 extends day {
  override title = "Snowverload";
    override part1(): string {
        const { nodeCount, adjacency } = this.buildGraph();
        const [groupA, groupB] = this.findThreeEdgeCutPartition(nodeCount, adjacency);
        return `Product of group sizes: ${groupA * groupB}`;
    }

    override part2(): string {
        return 'I Won';
    }

    /**
     * Finds the two components produced by removing the wiring diagram's minimum edge cut
     * (guaranteed by the puzzle to be exactly 3 wires), by modeling the graph as a unit-capacity
     * flow network and running Edmonds-Karp from a fixed source against every other node as a
     * candidate sink. The maximum flow between two nodes equals the minimum cut separating them;
     * once a sink is found whose max flow is exactly 3, the set of nodes still reachable from the
     * source in the residual graph is one component, and everything else is the other.
     * @param nodeCount total number of distinct components in the diagram
     * @param adjacency each node's set of directly wired neighbor indices
     * @returns the size of each of the two components after the 3-wire cut
     */
    private findThreeEdgeCutPartition(nodeCount: number, adjacency: Set<number>[]): [number, number] {
        const source = 0;

        for (let sink = 1; sink < nodeCount; sink++) {
            const capacity = this.buildCapacityMap(adjacency);
            const flow = this.maxFlow(adjacency, capacity, source, sink, 4);
            if (flow !== 3) continue;

            const reachable = this.residualReachable(adjacency, capacity, source);
            return [reachable.size, nodeCount - reachable.size];
        }

        throw new Error('No 3-edge cut found');
    }

    private maxFlow(adjacency: Set<number>[], capacity: Map<string, number>, source: number, sink: number, cap: number): number {
        let flow = 0;

        while (flow < cap) {
            const parent = this.findAugmentingPath(adjacency, capacity, source, sink);
            if (!parent) break;

            let node = sink;
            while (node !== source) {
                const prev = parent.get(node)!;
                capacity.set(`${prev},${node}`, (capacity.get(`${prev},${node}`) ?? 0) - 1);
                capacity.set(`${node},${prev}`, (capacity.get(`${node},${prev}`) ?? 0) + 1);
                node = prev;
            }
            flow++;
        }

        return flow;
    }

    private findAugmentingPath(adjacency: Set<number>[], capacity: Map<string, number>, source: number, sink: number): Map<number, number> | undefined {
        const parent = new Map<number, number>([[source, source]]);
        const queue = [source];
        let head = 0;

        while (head < queue.length) {
            const node = queue[head++];
            if (node === sink) return parent;

            for (const neighbor of adjacency[node]) {
                if (parent.has(neighbor)) continue;
                if ((capacity.get(`${node},${neighbor}`) ?? 0) <= 0) continue;
                parent.set(neighbor, node);
                queue.push(neighbor);
            }
        }

        return undefined;
    }

    private residualReachable(adjacency: Set<number>[], capacity: Map<string, number>, source: number): Set<number> {
        const reachable = new Set<number>([source]);
        const queue = [source];
        let head = 0;

        while (head < queue.length) {
            const node = queue[head++];
            for (const neighbor of adjacency[node]) {
                if (reachable.has(neighbor)) continue;
                if ((capacity.get(`${node},${neighbor}`) ?? 0) <= 0) continue;
                reachable.add(neighbor);
                queue.push(neighbor);
            }
        }

        return reachable;
    }

    private buildCapacityMap(adjacency: Set<number>[]): Map<string, number> {
        const capacity = new Map<string, number>();
        for (let node = 0; node < adjacency.length; node++) {
            for (const neighbor of adjacency[node]) {
                capacity.set(`${node},${neighbor}`, 1);
            }
        }
        return capacity;
    }

    private buildGraph(): { nodeCount: number; adjacency: Set<number>[] } {
        const nodeIndex = new Map<string, number>();
        const getIndex = (name: string): number => {
            if (!nodeIndex.has(name)) nodeIndex.set(name, nodeIndex.size);
            return nodeIndex.get(name)!;
        };

        const edges: [number, number][] = [];
        for (const line of this.input) {
            const [name, rest] = line.split(': ');
            const from = getIndex(name);
            for (const neighborName of rest.split(' ')) {
                edges.push([from, getIndex(neighborName)]);
            }
        }

        const adjacency: Set<number>[] = Array.from({ length: nodeIndex.size }, () => new Set());
        for (const [a, b] of edges) {
            adjacency[a].add(b);
            adjacency[b].add(a);
        }

        return { nodeCount: nodeIndex.size, adjacency };
    }
}
