import { day } from '../../helpers/day';

type Side = 'immune' | 'infection';

interface Group {
  side: Side;
  units: number;
  hitPoints: number;
  weaknesses: string[];
  immunities: string[];
  attackDamage: number;
  attackType: string;
  initiative: number;
}

interface CombatResult {
  groups: Group[];
  stalemate: boolean;
}

const GROUP_PATTERN =
  /^(\d+) units each with (\d+) hit points(?: \(([^)]*)\))? with an attack that does (\d+) (\w+) damage at initiative (\d+)$/;

export class year2018day24 extends day {
  override title = "Immune System Simulator 20XX";
  private immuneLines: string[] = [];
  private infectionLines: string[] = [];

  override preChallenge(): void {
    const blankIndex = this.input.indexOf('');
    this.immuneLines = this.input.slice(1, blankIndex);
    this.infectionLines = this.input.slice(blankIndex + 2);
  }

  override part1(): string {
    const { groups } = this.runCombat(0);
    return `Remaining units: ${this.totalUnits(groups)}`;
  }

  override part2(): string {
    let boost = 0;
    while (true) {
      const { groups, stalemate } = this.runCombat(boost);
      const infectionAlive = groups.some(group => group.side === 'infection');
      if (!stalemate && !infectionAlive) {
        return `Remaining units: ${this.totalUnits(groups)}`;
      }
      boost += 1;
    }
  }

  private buildGroups(boost: number): Group[] {
    const immuneGroups = this.parseGroups(this.immuneLines, 'immune').map(group => ({
      ...group,
      attackDamage: group.attackDamage + boost,
    }));
    const infectionGroups = this.parseGroups(this.infectionLines, 'infection');
    return [...immuneGroups, ...infectionGroups];
  }

  private parseGroups(lines: string[], side: Side): Group[] {
    return lines.filter(line => line.trim().length > 0).map(line => this.parseGroupLine(line, side));
  }

  private parseGroupLine(line: string, side: Side): Group {
    const match = line.match(GROUP_PATTERN);
    if (!match) {
      throw new Error(`Invalid group line: ${line}`);
    }

    const [, units, hitPoints, traits, attackDamage, attackType, initiative] = match;
    const weaknesses: string[] = [];
    const immunities: string[] = [];

    if (traits) {
      traits.split('; ').forEach(clause => {
        if (clause.startsWith('weak to ')) {
          weaknesses.push(...clause.replace('weak to ', '').split(', '));
        } else if (clause.startsWith('immune to ')) {
          immunities.push(...clause.replace('immune to ', '').split(', '));
        }
      });
    }

    return {
      side,
      units: Number(units),
      hitPoints: Number(hitPoints),
      weaknesses,
      immunities,
      attackDamage: Number(attackDamage),
      attackType,
      initiative: Number(initiative),
    };
  }

  private runCombat(boost: number): CombatResult {
    let groups = this.buildGroups(boost);

    while (groups.some(g => g.side === 'immune') && groups.some(g => g.side === 'infection')) {
      const totalBefore = this.totalUnits(groups);
      groups = this.runRound(groups);
      if (this.totalUnits(groups) === totalBefore) {
        return { groups, stalemate: true };
      }
    }

    return { groups, stalemate: false };
  }

  /**
   * Simulates one full combat round: every living group (both sides, ordered by
   * effective power then initiative) selects an unclaimed enemy target that it would
   * damage the most, then all chosen attacks resolve in initiative order, removing any
   * group whose units drop to zero.
   */
  private runRound(groups: Group[]): Group[] {
    const attackOrder = [...groups].sort(
      (a, b) => this.effectivePower(b) - this.effectivePower(a) || b.initiative - a.initiative,
    );

    const targeted = new Set<Group>();
    const pairings = new Map<Group, Group>();

    attackOrder.forEach(attacker => {
      const enemies = groups.filter(g => g.side !== attacker.side && !targeted.has(g));
      const target = this.selectTarget(attacker, enemies);
      if (target) {
        targeted.add(target);
        pairings.set(attacker, target);
      }
    });

    const attackingOrder = [...pairings.keys()].sort((a, b) => b.initiative - a.initiative);

    attackingOrder.forEach(attacker => {
      if (attacker.units <= 0) {
        return;
      }
      const defender = pairings.get(attacker)!;
      if (defender.units <= 0) {
        return;
      }
      const damage = this.damageDealt(attacker, defender);
      const unitsLost = Math.min(defender.units, Math.floor(damage / defender.hitPoints));
      defender.units -= unitsLost;
    });

    return groups.filter(g => g.units > 0);
  }

  private selectTarget(attacker: Group, enemies: Group[]): Group | null {
    let best: Group | null = null;
    let bestDamage = 0;

    enemies.forEach(enemy => {
      const damage = this.damageDealt(attacker, enemy);
      if (damage <= 0) {
        return;
      }
      if (!best || damage > bestDamage || (damage === bestDamage && this.isBetterTarget(enemy, best))) {
        best = enemy;
        bestDamage = damage;
      }
    });

    return best;
  }

  private isBetterTarget(candidate: Group, current: Group): boolean {
    const candidatePower = this.effectivePower(candidate);
    const currentPower = this.effectivePower(current);
    if (candidatePower !== currentPower) {
      return candidatePower > currentPower;
    }
    return candidate.initiative > current.initiative;
  }

  private damageDealt(attacker: Group, defender: Group): number {
    if (defender.immunities.includes(attacker.attackType)) {
      return 0;
    }
    const multiplier = defender.weaknesses.includes(attacker.attackType) ? 2 : 1;
    return this.effectivePower(attacker) * multiplier;
  }

  private effectivePower(group: Group): number {
    return group.units * group.attackDamage;
  }

  private totalUnits(groups: Group[]): number {
    return groups.reduce((sum, group) => sum + group.units, 0);
  }
}
