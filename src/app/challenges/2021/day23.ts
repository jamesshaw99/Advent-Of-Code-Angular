import { day } from '../../helpers/day';
import { dijkstra } from '../../helpers/graphSearch';

const ROOM_HALLWAY_COLS = [2, 4, 6, 8];
const ROOM_TYPES = ['A', 'B', 'C', 'D'];
const STEP_COST: Record<string, number> = { A: 1, B: 10, C: 100, D: 1000 };
const VALID_HALLWAY_STOPS = [0, 1, 3, 5, 7, 9, 10];

export class year2021day23 extends day {
  override title = "Amphipod";
  private rawLines: string[] = [];

  override preChallenge(): void {
    this.rawLines = this.input;
  }

  override part1(): string {
    return this.solve(this.rawLines, 2);
  }

  override part2(): string {
    const unfoldedLines = [
      this.rawLines[0],
      this.rawLines[1],
      this.rawLines[2],
      '  #D#C#B#A#',
      '  #D#B#A#C#',
      this.rawLines[3],
      this.rawLines[4],
    ];

    return this.solve(unfoldedLines, 4);
  }

  private solve(lines: string[], depth: number): string {
    const initialState = this.parseDiagram(lines, depth);
    const cost = dijkstra(
      initialState,
      (s) => s,
      (s) => this.legalMoves(s, depth),
      (s) => s === this.goalState(depth)
    );

    return `Least energy required: ${cost}`;
  }

  private parseDiagram(lines: string[], depth: number): string {
    const hallway = lines[1].slice(1, 12);
    const roomRows: string[][] = [];

    for (let i = 0; i < depth; i++) {
      const matches = lines[2 + i].match(/[A-D.]/g) ?? [];
      roomRows.push(matches);
    }

    const rooms = ROOM_TYPES.map((_, r) => roomRows.map((row) => row[r]).join(''));

    return hallway + rooms.join('');
  }

  private goalState(depth: number): string {
    return '.'.repeat(11) + ROOM_TYPES.map((t) => t.repeat(depth)).join('');
  }

  private stateToArrays(state: string, depth: number): { hallway: string[]; rooms: string[][] } {
    const hallway = state.slice(0, 11).split('');
    const rooms: string[][] = [];

    for (let r = 0; r < 4; r++) {
      const start = 11 + r * depth;
      rooms.push(state.slice(start, start + depth).split(''));
    }

    return { hallway, rooms };
  }

  private arraysToState(hallway: string[], rooms: string[][]): string {
    return hallway.join('') + rooms.map((room) => room.join('')).join('');
  }

  private isHallwayPathClear(hallway: string[], from: number, to: number): boolean {
    const lo = Math.min(from, to);
    const hi = Math.max(from, to);

    for (let i = lo; i <= hi; i++) {
      if (i === from) {
        continue;
      }
      if (hallway[i] !== '.') {
        return false;
      }
    }

    return true;
  }

  private legalMoves(state: string, depth: number): { node: string; cost: number }[] {
    const { hallway, rooms } = this.stateToArrays(state, depth);
    const moves: { node: string; cost: number }[] = [];

    moves.push(...this.roomToHallwayMoves(hallway, rooms));
    moves.push(...this.hallwayToRoomMoves(hallway, rooms, depth));

    return moves;
  }

  private roomToHallwayMoves(
    hallway: string[],
    rooms: string[][]
  ): { node: string; cost: number }[] {
    const moves: { node: string; cost: number }[] = [];

    for (let r = 0; r < 4; r++) {
      const roomType = ROOM_TYPES[r];
      const topIndex = rooms[r].findIndex((cell) => cell !== '.');

      if (topIndex === -1) {
        continue;
      }

      const settled = rooms[r].slice(topIndex).every((cell) => cell === roomType);
      if (settled) {
        continue;
      }

      const amphipod = rooms[r][topIndex];
      const roomCol = ROOM_HALLWAY_COLS[r];

      for (const h of VALID_HALLWAY_STOPS) {
        if (hallway[h] !== '.') {
          continue;
        }
        if (!this.isHallwayPathClear(hallway, roomCol, h)) {
          continue;
        }

        const steps = topIndex + 1 + Math.abs(h - roomCol);
        const cost = steps * STEP_COST[amphipod];

        const newHallway = [...hallway];
        const newRooms = rooms.map((room) => [...room]);
        newHallway[h] = amphipod;
        newRooms[r][topIndex] = '.';

        moves.push({ node: this.arraysToState(newHallway, newRooms), cost });
      }
    }

    return moves;
  }

  private hallwayToRoomMoves(
    hallway: string[],
    rooms: string[][],
    depth: number
  ): { node: string; cost: number }[] {
    const moves: { node: string; cost: number }[] = [];

    for (const h of VALID_HALLWAY_STOPS) {
      const amphipod = hallway[h];
      if (amphipod === '.') {
        continue;
      }

      const r = ROOM_TYPES.indexOf(amphipod);
      const destCol = ROOM_HALLWAY_COLS[r];
      const canEnter = rooms[r].every((cell) => cell === '.' || cell === amphipod);

      if (!canEnter) {
        continue;
      }

      let targetIndex = -1;
      for (let i = depth - 1; i >= 0; i--) {
        if (rooms[r][i] === '.') {
          targetIndex = i;
          break;
        }
      }

      if (targetIndex === -1) {
        continue;
      }
      if (!this.isHallwayPathClear(hallway, h, destCol)) {
        continue;
      }

      const steps = targetIndex + 1 + Math.abs(h - destCol);
      const cost = steps * STEP_COST[amphipod];

      const newHallway = [...hallway];
      const newRooms = rooms.map((room) => [...room]);
      newHallway[h] = '.';
      newRooms[r][targetIndex] = amphipod;

      moves.push({ node: this.arraysToState(newHallway, newRooms), cost });
    }

    return moves;
  }
}
