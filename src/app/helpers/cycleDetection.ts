export interface CycleDetectionResult<T> {
  terminated: boolean;
  state: T;
  steps: number;
}

/**
 * Repeatedly applies `step` to `state` until either a terminal state is reached or a
 * previously-seen state recurs (a cycle), whichever happens first. Useful for
 * simulations that would otherwise run forever or for an impractically large number
 * of steps once they start repeating.
 * @param initialState Starting state.
 * @param step Produces the next state from the current one.
 * @param key Produces a unique string identity for a state, used to detect repeats.
 * @param isTerminal Predicate for a natural stopping state; defaults to never stopping early.
 * @returns The state and step count at which the run stopped, plus whether it stopped
 * because `isTerminal` matched (`terminated: true`) rather than because a cycle was detected.
 */
export function runUntilCycleOrTerminal<T>(
  initialState: T,
  step: (state: T) => T,
  key: (state: T) => string,
  isTerminal: (state: T) => boolean = () => false
): CycleDetectionResult<T> {
  const seen = new Set<string>();
  let state = initialState;
  let steps = 0;

  while (true) {
    if (isTerminal(state)) {
      return { terminated: true, state, steps };
    }

    const stateKey = key(state);
    if (seen.has(stateKey)) {
      return { terminated: false, state, steps };
    }
    seen.add(stateKey);

    state = step(state);
    steps++;
  }
}
