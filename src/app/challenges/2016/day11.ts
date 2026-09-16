import { day } from '../../helpers/day';
import { bfs } from '../../helpers/graphSearch';

interface Facility {
  elevator: number;
  chipFloors: number[];
  genFloors: number[];
}

const TOP_FLOOR = 3;

function parseFacility(lines: string[]): Facility {
  const elementIndex = new Map<string, number>();
  const chipFloors: number[] = [];
  const genFloors: number[] = [];

  const indexFor = (element: string): number => {
    if (!elementIndex.has(element)) {
      elementIndex.set(element, elementIndex.size);
      chipFloors.push(-1);
      genFloors.push(-1);
    }
    return elementIndex.get(element)!;
  };

  lines.forEach((line, floor) => {
    for (const match of line.matchAll(/a ([a-z]+)-compatible microchip/g)) {
      chipFloors[indexFor(match[1])] = floor;
    }
    for (const match of line.matchAll(/a ([a-z]+) generator/g)) {
      genFloors[indexFor(match[1])] = floor;
    }
  });

  return { elevator: 0, chipFloors, genFloors };
}

/**
 * A floor is safe when every microchip on it either has no generators sharing the floor, or
 * its own matching generator is present to shield it from the others.
 */
function isFloorSafe(chipFloors: number[], genFloors: number[], floor: number): boolean {
  const hasGeneratorsOnFloor = genFloors.some(g => g === floor);
  if (!hasGeneratorsOnFloor) {
    return true;
  }
  return chipFloors.every((chipFloor, i) => chipFloor !== floor || genFloors[i] === floor);
}

/**
 * Canonicalises a facility state so isomorphic arrangements (where only the pairing of
 * elements, not their identity, matters) map to the same key: elements are interchangeable,
 * so the state is the elevator floor plus the sorted multiset of (chip floor, generator
 * floor) pairs.
 */
function stateKey(state: Facility): string {
  const pairs = state.chipFloors
    .map((chipFloor, i) => `${chipFloor},${state.genFloors[i]}`)
    .sort();
  return `${state.elevator}|${pairs.join(';')}`;
}

function isGoalState(state: Facility): boolean {
  return state.elevator === TOP_FLOOR && state.chipFloors.every(f => f === TOP_FLOOR) && state.genFloors.every(f => f === TOP_FLOOR);
}

function neighbors(state: Facility): Facility[] {
  const itemsOnFloor: { kind: 'chip' | 'gen'; index: number }[] = [];
  state.chipFloors.forEach((f, i) => f === state.elevator && itemsOnFloor.push({ kind: 'chip', index: i }));
  state.genFloors.forEach((f, i) => f === state.elevator && itemsOnFloor.push({ kind: 'gen', index: i }));

  const moves: { kind: 'chip' | 'gen'; index: number }[][] = [];
  for (let i = 0; i < itemsOnFloor.length; i++) {
    moves.push([itemsOnFloor[i]]);
    for (let j = i + 1; j < itemsOnFloor.length; j++) {
      moves.push([itemsOnFloor[i], itemsOnFloor[j]]);
    }
  }

  const results: Facility[] = [];

  for (const direction of [1, -1]) {
    const nextFloor = state.elevator + direction;
    if (nextFloor < 0 || nextFloor > TOP_FLOOR) {
      continue;
    }

    for (const items of moves) {
      const chipFloors = [...state.chipFloors];
      const genFloors = [...state.genFloors];

      for (const item of items) {
        if (item.kind === 'chip') {
          chipFloors[item.index] = nextFloor;
        } else {
          genFloors[item.index] = nextFloor;
        }
      }

      if (isFloorSafe(chipFloors, genFloors, state.elevator) && isFloorSafe(chipFloors, genFloors, nextFloor)) {
        results.push({ elevator: nextFloor, chipFloors, genFloors });
      }
    }
  }

  return results;
}

function minStepsToTopFloor(facility: Facility): number {
  const visited = bfs(facility, stateKey, neighbors, isGoalState);
  const goal = [...visited.values()].find(entry => isGoalState(entry.node));
  return goal?.distance ?? -1;
}

export class year2016day11 extends day {
  override title = 'Radioisotope Thermoelectric Generators';

  override part1(): string {
    const facility = parseFacility(this.input);
    return `Minimum steps to bring everything to the top floor: ${minStepsToTopFloor(facility)}`;
  }

  override part2(): string {
    const facility = parseFacility(this.input);
    facility.chipFloors.push(0, 0);
    facility.genFloors.push(0, 0);
    return `Minimum steps with the two extra elerium and dilithium pairs: ${minStepsToTopFloor(facility)}`;
  }
}
