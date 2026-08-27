import { day } from '../../helpers/day';

interface Program {
  name: string;
  weight: number;
  children: string[];
}

export class year2017day7 extends day {
  override title = "Recursive Circus";

  override part1(): string {
    return `Root program name: ${this.findRoot()}`;
  }

  override part2(): string {
    const programs = this.parsePrograms();
    const root = this.findRoot();
    return `Corrected weight of the unbalanced program: ${this.findCorrectedWeight(root, programs)}`;
  }

  private findRoot(): string {
    const programs = [...this.parsePrograms().values()];
    const allChildren = new Set(programs.flatMap(program => program.children));
    return programs.find(program => !allChildren.has(program.name))!.name;
  }

  private parsePrograms(): Map<string, Program> {
    const programs = new Map<string, Program>();

    for (const line of this.input) {
      const match = line.match(/^(\w+) \((\d+)\)(?: -> (.+))?$/);
      if (!match) continue;

      const [, name, weight, childrenList] = match;
      programs.set(name, {
        name,
        weight: Number(weight),
        children: childrenList ? childrenList.split(', ') : [],
      });
    }

    return programs;
  }

  /**
   * Computes each program's total weight (own weight plus all descendants), then walks
   * down from `name` as long as its children are unbalanced among themselves, following
   * the one child whose total weight differs from its siblings. When a node is reached
   * whose own children are all balanced, that node's weight is the source of the
   * imbalance; the weight it would need to make its subtree match its sibling subtrees
   * is returned.
   */
  private findCorrectedWeight(name: string, programs: Map<string, Program>): number {
    const totalWeightCache = new Map<string, number>();

    const totalWeight = (nodeName: string): number => {
      if (totalWeightCache.has(nodeName)) return totalWeightCache.get(nodeName)!;

      const program = programs.get(nodeName)!;
      const total = program.weight + program.children.reduce((sum, child) => sum + totalWeight(child), 0);
      totalWeightCache.set(nodeName, total);
      return total;
    };

    let current = name;
    let targetTotalWeight = -1;

    for (;;) {
      const program = programs.get(current)!;
      const childWeights = program.children.map(child => totalWeight(child));
      const counts = new Map<number, number>();
      childWeights.forEach(weight => counts.set(weight, (counts.get(weight) ?? 0) + 1));

      if (counts.size <= 1) {
        return program.weight + (targetTotalWeight - totalWeight(current));
      }

      const oddWeight = [...counts.entries()].find(([, count]) => count === 1)![0];
      const commonWeight = [...counts.entries()].find(([weight]) => weight !== oddWeight)![0];
      const oddIndex = childWeights.indexOf(oddWeight);

      targetTotalWeight = commonWeight;
      current = program.children[oddIndex];
    }
  }
}
