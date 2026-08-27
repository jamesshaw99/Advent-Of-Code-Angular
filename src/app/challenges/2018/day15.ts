import { day } from '../../helpers/day';
import { manhattanDistance, ORTHOGONAL_DIRECTIONS, readingOrder } from '../../helpers/grid';
import { Point } from '../../models/point';

interface UnitTemplate {
  x: number;
  y: number;
  type: 'E' | 'G';
}

interface Unit extends UnitTemplate {
  hp: number;
  attack: number;
}

interface CombatResult {
  rounds: number;
  totalHp: number;
  elvesDied: boolean;
}

export class year2018day15 extends day {
  override title = "Beverage Bandits";
  private walls = new Set<string>();
  private unitsTemplate: UnitTemplate[] = [];
  private rows = 0;
  private cols = 0;

  override preChallenge(): void {
    this.walls = new Set();
    this.unitsTemplate = [];
    this.rows = this.input.length;
    this.cols = this.input[0]?.length ?? 0;

    this.input.forEach((row, y) => {
      [...row].forEach((char, x) => {
        if (char === '#') {
          this.walls.add(`${x},${y}`);
        } else if (char === 'E' || char === 'G') {
          this.unitsTemplate.push({ x, y, type: char });
        }
      });
    });
  }

  override part1(): string {
    const { rounds, totalHp } = this.simulate(3, 3);
    return `Outcome: ${rounds * totalHp}`;
  }

  override part2(): string {
    let elfAttack = 4;
    while (true) {
      const { rounds, totalHp, elvesDied } = this.simulate(elfAttack, 3);
      if (!elvesDied) {
        return `Outcome: ${rounds * totalHp}`;
      }
      elfAttack++;
    }
  }

  /**
   * Runs a full combat simulation from the original starting positions with
   * the given attack powers, returning the number of full rounds completed,
   * the total remaining hit points once combat ends, and whether any elf died.
   */
  private simulate(elfAttack: number, goblinAttack: number): CombatResult {
    const units: Unit[] = this.unitsTemplate.map(template => ({
      ...template,
      hp: 200,
      attack: template.type === 'E' ? elfAttack : goblinAttack,
    }));

    let rounds = 0;

    while (true) {
      const order = [...units].filter(unit => unit.hp > 0).sort(readingOrder);
      let combatEndedEarly = false;

      for (const unit of order) {
        if (unit.hp <= 0) {
          continue;
        }
        const enemiesRemain = units.some(other => other.hp > 0 && other.type !== unit.type);
        if (!enemiesRemain) {
          combatEndedEarly = true;
          break;
        }
        this.takeTurn(unit, units);
      }

      if (combatEndedEarly) {
        break;
      }
      rounds++;
    }

    const totalHp = units.filter(unit => unit.hp > 0).reduce((sum, unit) => sum + unit.hp, 0);
    const elvesDied = units.some(unit => unit.type === 'E' && unit.hp <= 0);
    return { rounds, totalHp, elvesDied };
  }

  private takeTurn(unit: Unit, units: Unit[]): void {
    if (!this.hasAdjacentEnemy(unit, units)) {
      this.moveUnit(unit, units);
    }
    this.attack(unit, units);
  }

  private hasAdjacentEnemy(unit: Unit, units: Unit[]): boolean {
    return units.some(other => other.hp > 0 && other.type !== unit.type && manhattanDistance(unit.x, unit.y, other.x, other.y) === 1);
  }

  private moveUnit(unit: Unit, units: Unit[]): void {
    const occupied = new Set(units.filter(other => other.hp > 0 && other !== unit).map(other => `${other.x},${other.y}`));
    const enemies = units.filter(other => other.hp > 0 && other.type !== unit.type);
    if (enemies.length === 0) {
      return;
    }

    const inRange = new Set<string>();
    for (const enemy of enemies) {
      for (const [dx, dy] of ORTHOGONAL_DIRECTIONS) {
        const key = `${enemy.x + dx},${enemy.y + dy}`;
        if (!this.walls.has(key) && !occupied.has(key)) {
          inRange.add(key);
        }
      }
    }

    if (inRange.size === 0) {
      return;
    }

    const distFromUnit = this.bfsDistances(unit.x, unit.y, occupied);
    const candidates = [...inRange]
      .filter(key => distFromUnit.has(key))
      .map(key => this.toDistancedPoint(key, distFromUnit.get(key)!));

    if (candidates.length === 0) {
      return;
    }

    candidates.sort((a, b) => a.dist - b.dist || readingOrder(a, b));
    const target = candidates[0];

    const distFromTarget = this.bfsDistances(target.x, target.y, occupied);
    const steps = ORTHOGONAL_DIRECTIONS.map(([dx, dy]) => ({ x: unit.x + dx, y: unit.y + dy }))
      .filter(point => distFromTarget.has(`${point.x},${point.y}`))
      .map(point => ({ ...point, dist: distFromTarget.get(`${point.x},${point.y}`)! }));

    if (steps.length === 0) {
      return;
    }

    steps.sort((a, b) => a.dist - b.dist || readingOrder(a, b));
    unit.x = steps[0].x;
    unit.y = steps[0].y;
  }

  private attack(unit: Unit, units: Unit[]): void {
    const targets = units
      .filter(other => other.hp > 0 && other.type !== unit.type && manhattanDistance(unit.x, unit.y, other.x, other.y) === 1)
      .sort((a, b) => a.hp - b.hp || readingOrder(a, b));

    if (targets.length === 0) {
      return;
    }

    targets[0].hp -= unit.attack;
  }

  /**
   * Breadth-first search over open, unoccupied floor tiles from the given
   * origin, returning the shortest step distance to every reachable tile.
   */
  private bfsDistances(startX: number, startY: number, occupied: Set<string>): Map<string, number> {
    const dist = new Map<string, number>();
    dist.set(`${startX},${startY}`, 0);
    const queue: Point[] = [{ x: startX, y: startY }];
    let head = 0;

    while (head < queue.length) {
      const current = queue[head++];
      const currentDist = dist.get(`${current.x},${current.y}`)!;

      for (const [dx, dy] of ORTHOGONAL_DIRECTIONS) {
        const x = current.x + dx;
        const y = current.y + dy;
        const key = `${x},${y}`;
        if (x < 0 || y < 0 || x >= this.cols || y >= this.rows) {
          continue;
        }
        if (dist.has(key) || this.walls.has(key) || occupied.has(key)) {
          continue;
        }
        dist.set(key, currentDist + 1);
        queue.push({ x, y });
      }
    }

    return dist;
  }

  private toDistancedPoint(key: string, dist: number): Point & { dist: number } {
    const [x, y] = key.split(',').map(Number);
    return { x, y, dist };
  }
}
