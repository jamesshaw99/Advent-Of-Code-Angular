import { year2024day6 } from '../day6';

describe('2024 day6', () => {
  const input = [
    '....#.....',
    '.........#',
    '..........',
    '..#.......',
    '.......#..',
    '..........',
    '.#..^.....',
    '........#.',
    '#.........',
    '......#...',
  ];

  let challenge: year2024day6;

  beforeEach(() => {
    challenge = new year2024day6();
    challenge.input = input;
    challenge.preChallenge();
  });

  describe('preChallenge', () => {
    it('should correctly initialize the challenge', () => {
      // Assert
      expect(challenge.guardPosition).toEqual({ row: 6, col: 4 });
      expect(challenge.directionIndex).toEqual(0);
    });
  });

  describe('part1', () => {
    it('should correctly calculate the number of distinct positions visited', () => {
      // Act
      const result = challenge.part1();

      // Assert
      expect(result).toBe('Distinct positions visited: 41');
    });
  });

  describe('part2', () => {
    it('should correctly calculate the number of obstruction points to cause a loop', () => {
      // Act
      const result = challenge.part2();

      // Assert
      expect(result).toBe('Possible obstruction positions: 6');
    });
  });

  describe('simulateWithObstacle', () => {
    it('should correctly simulate with a given obstruction', () => {
      // Arrange
      const obstacle = { row: 6, col: 3 };

      // Act
      const isLoop = challenge.simulateWithObstacle(obstacle);

      // Assert
      expect(isLoop).toBe(true);
    });

    it('should return false if no loop detected', () => {
      // Arrange
      const obstacle = { row: 1, col: 1 };

      // Act
      const isLoop = challenge.simulateWithObstacle(obstacle);

      // Assert
      expect(isLoop).toBe(false);
    });
  });

  describe('findGuard', () => {
    it('should return the location of the guard', () => {
    // Arrange
    challenge.map = challenge.input.map((row) => row.split(''));

        // Act
        const location = challenge.findGuard();

        // Assert
        expect(location.row).toBe(6);
        expect(location.col).toBe(4);
    })

    it('should throw error when guard not found', () => {
        // Assert
        expect(() => challenge.findGuard()).toThrow(new Error('Guard not found on the map'));
    });
  })

  describe('markVisited', () => {
    it(`should mark location with an 'x'`, () => {
        // Arrange
        expect(challenge.map[1][1]).toBe('.');

        // Act
        challenge.markVisited(1,1);

        // Assert
        expect(challenge.map[1][1]).toBe('X');
    })
  })

  describe('canMoveForward', () => {
    it('should return true if guard is out of map', () => {
        // Arrange
        challenge.guardPosition = { row: 0, col: 0 };

        // Act
        challenge.directionIndex = 0
        const resultUp = challenge.canMoveForward();

        // Assert
        expect(resultUp).toBe(true);

        // Act
        challenge.directionIndex = 3
        const resultLeft = challenge.canMoveForward();

        // Assert
        expect(resultLeft).toBe(true);

        // Arrange
        challenge.guardPosition = { row: challenge.map.length, col: challenge.map[0].length };

        // Act
        challenge.directionIndex = 1
        const resultRight = challenge.canMoveForward();

        // Assert
        expect(resultRight).toBe(true);

        // Act
        challenge.directionIndex = 2
        const resultDown = challenge.canMoveForward();

        // Assert
        expect(resultDown).toBe(true);
    })
  })
});
