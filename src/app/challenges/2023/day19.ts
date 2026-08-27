import { day } from "../../helpers/day";

type Category = 'x' | 'm' | 'a' | 's';

interface Rule {
    category?: Category;
    operator?: '<' | '>';
    value?: number;
    destination: string;
}

interface Workflow {
    name: string;
    rules: Rule[];
}

type Part = Record<Category, number>;
type Range = Record<Category, [number, number]>;

export class year2023day19 extends day {
  override title = "Aplenty";
    override part1(): string {
        const { workflows, parts } = this.parseInput();

        const total = parts
            .filter(part => this.isAccepted(part, workflows))
            .reduce((sum, part) => sum + part.x + part.m + part.a + part.s, 0);

        return `Sum of accepted ratings: ${total}`;
    }

    override part2(): string {
        const { workflows } = this.parseInput();
        const fullRange: Range = { x: [1, 4000], a: [1, 4000], m: [1, 4000], s: [1, 4000] };

        const total = this.countAccepted(workflows, 'in', fullRange);
        return `Distinct accepted combinations: ${total}`;
    }

    private isAccepted(part: Part, workflows: Map<string, Workflow>): boolean {
        let current = 'in';

        while (current !== 'A' && current !== 'R') {
            const workflow = workflows.get(current)!;
            const rule = workflow.rules.find(candidate =>
                !candidate.category || this.matchesRule(part, candidate));
            current = rule!.destination;
        }

        return current === 'A';
    }

    private matchesRule(part: Part, rule: Rule): boolean {
        const partValue = part[rule.category!];
        return rule.operator === '<' ? partValue < rule.value! : partValue > rule.value!;
    }

    /**
     * Counts the number of distinct (x, m, a, s) combinations within `range` that are ultimately
     * accepted, by recursively splitting the range at each workflow rule's threshold: the portion
     * satisfying a rule is routed to that rule's destination, and the remainder falls through to
     * later rules in the same workflow.
     * @param workflows all parsed workflows, keyed by name
     * @param name the workflow currently being evaluated ('A'/'R' are terminal)
     * @param range the inclusive value range still under consideration for each category
     * @returns the count of distinct combinations within `range` this workflow ultimately accepts
     */
    private countAccepted(workflows: Map<string, Workflow>, name: string, range: Range): number {
        if (name === 'R') return 0;
        if (name === 'A') return this.rangeSize(range);

        const workflow = workflows.get(name)!;
        let remaining = range;
        let total = 0;

        for (const rule of workflow.rules) {
            if (!rule.category) {
                total += this.countAccepted(workflows, rule.destination, remaining);
                break;
            }

            const [low, high] = remaining[rule.category];
            const [matchRange, restRange]: [[number, number], [number, number]] = rule.operator === '<'
                ? [[low, Math.min(high, rule.value! - 1)], [Math.max(low, rule.value!), high]]
                : [[Math.max(low, rule.value! + 1), high], [low, Math.min(high, rule.value!)]];

            if (matchRange[0] <= matchRange[1]) {
                total += this.countAccepted(workflows, rule.destination, { ...remaining, [rule.category]: matchRange });
            }

            if (restRange[0] > restRange[1]) break;
            remaining = { ...remaining, [rule.category]: restRange };
        }

        return total;
    }

    private rangeSize(range: Range): number {
        return (['x', 'm', 'a', 's'] as Category[])
            .reduce((product, category) => product * (range[category][1] - range[category][0] + 1), 1);
    }

    private parseInput(): { workflows: Map<string, Workflow>; parts: Part[] } {
        const blankIndex = this.input.indexOf('');
        const workflowLines = this.input.slice(0, blankIndex);
        const partLines = this.input.slice(blankIndex + 1);

        const workflows = new Map<string, Workflow>();
        for (const line of workflowLines) {
            const [, name, body] = line.match(/^(\w+)\{(.+)\}$/)!;
            const ruleTexts = body.split(',');
            const rules: Rule[] = ruleTexts.map(text => {
                const match = text.match(/^([xmas])([<>])(\d+):(\w+)$/);
                if (!match) return { destination: text };
                const [, category, operator, value, destination] = match;
                return { category: category as Category, operator: operator as '<' | '>', value: Number(value), destination };
            });
            workflows.set(name, { name, rules });
        }

        const parts: Part[] = partLines.map(line => {
            const [, x, m, a, s] = line.match(/x=(\d+),m=(\d+),a=(\d+),s=(\d+)/)!;
            return { x: Number(x), m: Number(m), a: Number(a), s: Number(s) };
        });

        return { workflows, parts };
    }
}
