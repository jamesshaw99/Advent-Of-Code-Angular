import {
  isPipe,
  oppositeOpening,
  PIPE_DIRECTIONS,
  PIPE_DOWN,
  PIPE_LEFT,
  PIPE_RIGHT,
  PIPE_UP,
  pipeOpenings,
  pipeWithOpenings,
} from '../pipes';

describe('pipes', () => {
  describe('pipeOpenings', () => {
    it.each([
      { tile: '|', expected: PIPE_UP | PIPE_DOWN },
      { tile: '-', expected: PIPE_LEFT | PIPE_RIGHT },
      { tile: 'F', expected: PIPE_DOWN | PIPE_RIGHT },
      { tile: '7', expected: PIPE_DOWN | PIPE_LEFT },
      { tile: 'L', expected: PIPE_UP | PIPE_RIGHT },
      { tile: 'J', expected: PIPE_UP | PIPE_LEFT },
    ])('should open $tile towards its two sides', ({ tile, expected }) => {
      // Act
      const result = pipeOpenings(tile);

      // Assert
      expect(result).toBe(expected);
    });

    it.each(['.', '#', 'S', 'toString'])('should give no openings for %s', tile => {
      // Act
      const result = pipeOpenings(tile);

      // Assert
      expect(result).toBe(0);
    });
  });

  describe('isPipe', () => {
    it('should only accept the six pipe tiles', () => {
      // Act
      const result = [...'|-F7LJ.#S'].map(isPipe);

      // Assert
      expect(result).toEqual([true, true, true, true, true, true, false, false, false]);
    });
  });

  describe('pipeWithOpenings', () => {
    it('should find the pipe for a pair of sides', () => {
      // Act
      const result = pipeWithOpenings(PIPE_UP | PIPE_LEFT);

      // Assert
      expect(result).toBe('J');
    });

    it('should find nothing for a single side', () => {
      // Act
      const result = pipeWithOpenings(PIPE_UP);

      // Assert
      expect(result).toBeUndefined();
    });
  });

  describe('oppositeOpening', () => {
    it('should face each side towards the one across from it', () => {
      // Act
      const result = [PIPE_UP, PIPE_RIGHT, PIPE_DOWN, PIPE_LEFT].map(oppositeOpening);

      // Assert
      expect(result).toEqual([PIPE_DOWN, PIPE_LEFT, PIPE_UP, PIPE_RIGHT]);
    });
  });

  describe('PIPE_DIRECTIONS', () => {
    it('should pair each side with its grid step', () => {
      // Act
      const result = PIPE_DIRECTIONS.map(({ bit, dRow, dCol }) => [bit, dRow, dCol]);

      // Assert
      expect(result).toEqual([
        [PIPE_UP, -1, 0],
        [PIPE_RIGHT, 0, 1],
        [PIPE_DOWN, 1, 0],
        [PIPE_LEFT, 0, -1],
      ]);
    });
  });
});
