import { day } from "../../helpers/day";
import { lcmAll } from "../../helpers/mathUtils";

type ModuleType = 'broadcaster' | 'flipFlop' | 'conjunction' | 'untyped';

interface ModuleConfig {
    name: string;
    type: ModuleType;
    destinations: string[];
}

interface Pulse {
    from: string;
    to: string;
    high: boolean;
}

export class year2023day20 extends day {
  override title = "Pulse Propagation";
    override part1(): string {
        const modules = this.parseModules();
        const flipFlopState = new Map<string, boolean>();
        const conjunctionMemory = this.buildConjunctionMemory(modules);

        let lowCount = 0;
        let highCount = 0;

        for (let i = 0; i < 1000; i++) {
            const pulses = this.pressButton(modules, flipFlopState, conjunctionMemory);
            for (const pulse of pulses) {
                if (pulse.high) highCount++; else lowCount++;
            }
        }

        return `Low x High: ${lowCount * highCount}`;
    }

    override part2(): string {
        const modules = this.parseModules();
        const flipFlopState = new Map<string, boolean>();
        const conjunctionMemory = this.buildConjunctionMemory(modules);

        const feeder = modules.find(module => module.destinations.includes('rx'))!;
        const watchedInputs = new Set(modules.filter(module => module.destinations.includes(feeder.name)).map(module => module.name));
        const cycleLengths = new Map<string, number>();

        let presses = 0;
        while (cycleLengths.size < watchedInputs.size) {
            presses++;
            const pulses = this.pressButton(modules, flipFlopState, conjunctionMemory);
            for (const pulse of pulses) {
                if (pulse.high && pulse.to === feeder.name && watchedInputs.has(pulse.from) && !cycleLengths.has(pulse.from)) {
                    cycleLengths.set(pulse.from, presses);
                }
            }
        }

        const answer = lcmAll([...cycleLengths.values()]);
        return `Fewest button presses: ${answer}`;
    }

    private pressButton(
        modules: ModuleConfig[],
        flipFlopState: Map<string, boolean>,
        conjunctionMemory: Map<string, Map<string, boolean>>
    ): Pulse[] {
        const moduleMap = new Map(modules.map(module => [module.name, module]));
        const sent: Pulse[] = [];
        const queue: Pulse[] = [{ from: 'button', to: 'broadcaster', high: false }];

        while (queue.length > 0) {
            const pulse = queue.shift()!;
            sent.push(pulse);

            const target = moduleMap.get(pulse.to);
            if (!target) continue;

            if (target.type === 'broadcaster') {
                for (const destination of target.destinations) {
                    queue.push({ from: target.name, to: destination, high: pulse.high });
                }
            } else if (target.type === 'flipFlop') {
                if (pulse.high) continue;
                const isOn = !(flipFlopState.get(target.name) ?? false);
                flipFlopState.set(target.name, isOn);
                for (const destination of target.destinations) {
                    queue.push({ from: target.name, to: destination, high: isOn });
                }
            } else if (target.type === 'conjunction') {
                const memory = conjunctionMemory.get(target.name)!;
                memory.set(pulse.from, pulse.high);
                const allHigh = [...memory.values()].every(value => value);
                for (const destination of target.destinations) {
                    queue.push({ from: target.name, to: destination, high: !allHigh });
                }
            }
        }

        return sent;
    }

    private buildConjunctionMemory(modules: ModuleConfig[]): Map<string, Map<string, boolean>> {
        const memory = new Map<string, Map<string, boolean>>();

        for (const module of modules) {
            if (module.type !== 'conjunction') continue;
            const inputs = modules.filter(candidate => candidate.destinations.includes(module.name));
            memory.set(module.name, new Map(inputs.map(input => [input.name, false])));
        }

        return memory;
    }

    private parseModules(): ModuleConfig[] {
        return this.input.map(line => {
            const [rawName, rawDestinations] = line.split(' -> ');
            const destinations = rawDestinations.split(', ');

            if (rawName === 'broadcaster') return { name: rawName, type: 'broadcaster' as ModuleType, destinations };
            if (rawName.startsWith('%')) return { name: rawName.slice(1), type: 'flipFlop' as ModuleType, destinations };
            if (rawName.startsWith('&')) return { name: rawName.slice(1), type: 'conjunction' as ModuleType, destinations };
            return { name: rawName, type: 'untyped' as ModuleType, destinations };
        });
    }
}
