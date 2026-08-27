import { day } from "../../helpers/day";
import { UnionFind } from "../../helpers/unionFind";

export class year2017day12 extends day {
    override title = "Digital Plumber";

    override part1(): string {
        const { unionFind, idToIndex } = this.buildUnionFind();
        const rootOfZero = unionFind.find(idToIndex.get(0)!);

        let count = 0;
        for (const index of idToIndex.values()) {
            if (unionFind.find(index) === rootOfZero) count++;
        }

        return `Number of programs in the group containing program 0: ${count}`;
    }

    override part2(): string {
        const { unionFind } = this.buildUnionFind();
        return `Total number of distinct groups: ${unionFind.getComponentSizes().length}`;
    }

    private buildUnionFind(): { unionFind: UnionFind; idToIndex: Map<number, number> } {
        const pairs = this.input
            .filter(line => line.trim().length > 0)
            .map(line => this.parseLine(line));

        const idToIndex = new Map<number, number>();
        for (const { id, connections } of pairs) {
            this.registerId(idToIndex, id);
            for (const connection of connections) {
                this.registerId(idToIndex, connection);
            }
        }

        const unionFind = new UnionFind(idToIndex.size);
        for (const { id, connections } of pairs) {
            for (const connection of connections) {
                unionFind.union(idToIndex.get(id)!, idToIndex.get(connection)!);
            }
        }

        return { unionFind, idToIndex };
    }

    private registerId(idToIndex: Map<number, number>, id: number): void {
        if (!idToIndex.has(id)) {
            idToIndex.set(id, idToIndex.size);
        }
    }

    private parseLine(line: string): { id: number; connections: number[] } {
        const [idPart, connectionsPart] = line.split('<->').map(part => part.trim());
        const id = Number(idPart);
        const connections = connectionsPart.split(',').map(value => Number(value.trim()));
        return { id, connections };
    }
}
