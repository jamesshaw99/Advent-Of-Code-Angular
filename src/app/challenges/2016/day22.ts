import { day } from '../../helpers/day';
import { bfs } from '../../helpers/graphSearch';
import { inBounds, ORTHOGONAL_DIRECTIONS } from '../../helpers/grid';

interface StorageNode {
  x: number;
  y: number;
  size: number;
  used: number;
  avail: number;
}

function parseNodes(lines: string[]): StorageNode[] {
  return lines
    .filter(line => line.startsWith('/dev/grid/'))
    .map(line => {
      const match = line.match(/node-x(\d+)-y(\d+)\s+(\d+)T\s+(\d+)T\s+(\d+)T/)!;
      const [, x, y, size, used, avail] = match.map(Number);
      return { x, y, size, used, avail };
    });
}

function isWall(node: StorageNode, emptyNodeSize: number): boolean {
  return node.used > emptyNodeSize;
}

/**
 * Solves the sliding-puzzle shape of part 2: the empty node must first reach the position
 * directly left of the goal data (a grid BFS avoiding "wall" nodes too full to ever receive
 * data), which shifts the goal one step left for free. Each further leftward shift then costs
 * exactly 5 moves (walk the empty node around the goal node, then swap), since walls block the
 * direct path back to its left side.
 *
 * A node counts as a wall if its used space exceeds the empty node's size: only the empty node
 * ever receives data as it moves around the grid, so anything bigger than that can never be
 * moved out of the way (comparing against the largest other node instead would let one big wall
 * mask a second, smaller-but-still-unmovable one, undercounting the BFS distance).
 */
function movesToDeliverGoalData(nodes: StorageNode[]): number {
  const width = Math.max(...nodes.map(n => n.x)) + 1;
  const height = Math.max(...nodes.map(n => n.y)) + 1;
  const emptyNode = nodes.find(node => node.used === 0)!;
  const walls = new Set(nodes.filter(node => isWall(node, emptyNode.size)).map(node => `${node.x},${node.y}`));
  const goalX = width - 1;

  const neighbors = (point: { x: number; y: number }): { x: number; y: number }[] =>
    ORTHOGONAL_DIRECTIONS.map(([dy, dx]) => ({ x: point.x + dx, y: point.y + dy })).filter(
      ({ x, y }) => inBounds(y, x, height, width) && !walls.has(`${x},${y}`)
    );

  const target = { x: goalX - 1, y: 0 };
  const visited = bfs(
    { x: emptyNode.x, y: emptyNode.y },
    point => `${point.x},${point.y}`,
    neighbors,
    point => point.x === target.x && point.y === target.y
  );
  const pathLength = visited.get(`${target.x},${target.y}`)!.distance;

  return pathLength + 1 + 5 * (goalX - 1);
}

export class year2016day22 extends day {
  override title = 'Grid Computing';

  override part1(): string {
    const nodes = parseNodes(this.input);
    let viablePairs = 0;

    for (const a of nodes) {
      if (a.used === 0) {
        continue;
      }
      for (const b of nodes) {
        if (a !== b && a.used <= b.avail) {
          viablePairs++;
        }
      }
    }

    return `Viable pairs of nodes: ${viablePairs}`;
  }

  override part2(): string {
    return `Fewest steps to move the goal data to node x=0 y=0: ${movesToDeliverGoalData(parseNodes(this.input))}`;
  }
}
