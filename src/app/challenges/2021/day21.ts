import { day } from '../../helpers/day';

export class year2021day21 extends day {
  override title = "Dirac Dice";
  private player1Start = 0;
  private player2Start = 0;

  override preChallenge(): void {
    this.player1Start = Number(this.input[0].split(': ')[1]);
    this.player2Start = Number(this.input[1].split(': ')[1]);
  }

  override part1(): string {
    return `Losing score times dice rolls: ${this.playDeterministicGame()}`;
  }

  override part2(): string {
    const cache = new Map<string, [number, number]>();
    const [player1Wins, player2Wins] = this.countWins(this.player1Start, 0, this.player2Start, 0, cache);
    return `Most universe wins: ${Math.max(player1Wins, player2Wins)}`;
  }

  private playDeterministicGame(): number {
    const positions = [this.player1Start, this.player2Start];
    const scores = [0, 0];
    let dieValue = 1;
    let rollCount = 0;
    let currentPlayer = 0;

    const rollDie = (): number => {
      const value = dieValue;
      dieValue = (dieValue % 100) + 1;
      rollCount++;
      return value;
    };

    while (true) {
      const rollSum = rollDie() + rollDie() + rollDie();
      positions[currentPlayer] = ((positions[currentPlayer] - 1 + rollSum) % 10) + 1;
      scores[currentPlayer] += positions[currentPlayer];

      if (scores[currentPlayer] >= 1000) {
        const losingPlayer = 1 - currentPlayer;
        return scores[losingPlayer] * rollCount;
      }

      currentPlayer = 1 - currentPlayer;
    }
  }

  private static readonly ROLL_SUM_FREQUENCIES: [number, number][] = [
    [3, 1],
    [4, 3],
    [5, 6],
    [6, 7],
    [7, 6],
    [8, 3],
    [9, 1],
  ];

  /**
   * Recursively counts, across every quantum-die universe branching from this state, how many
   * universes the current player (about to roll) eventually wins versus how many the other
   * player wins. Each turn forks into up to 7 branches weighted by how many of the 27 three-roll
   * combinations produce each possible sum. The recursive call swaps player/otherPlayer arguments
   * to model turn alternation without a separate "whose turn" field, and the returned pair is
   * swapped back so it stays expressed from this call's own current-player perspective.
   * @param pos current player's position before rolling this turn
   * @param score current player's score before rolling this turn
   * @param otherPos other player's position
   * @param otherScore other player's score (already includes their most recent move)
   * @param cache memoized results keyed by the full state, scoped to a single part2() run
   * @returns [universes current player wins, universes other player wins]
   */
  private countWins(
    pos: number,
    score: number,
    otherPos: number,
    otherScore: number,
    cache: Map<string, [number, number]>
  ): [number, number] {
    if (otherScore >= 21) {
      return [0, 1];
    }

    const key = `${pos},${score},${otherPos},${otherScore}`;
    const cached = cache.get(key);
    if (cached) {
      return cached;
    }

    let currentWins = 0;
    let otherWins = 0;

    for (const [rollSum, frequency] of year2021day21.ROLL_SUM_FREQUENCIES) {
      const newPos = ((pos - 1 + rollSum) % 10) + 1;
      const newScore = score + newPos;
      const [a, b] = this.countWins(otherPos, otherScore, newPos, newScore, cache);
      currentWins += frequency * b;
      otherWins += frequency * a;
    }

    const result: [number, number] = [currentWins, otherWins];
    cache.set(key, result);
    return result;
  }
}
