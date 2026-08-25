import { ProgramExecutor } from '../../intcode/program-executor';

describe('ProgramExecutor', () => {
  let executor: ProgramExecutor;

  describe('constructor', () => {
    it('should initialize with string input', () => {
      // Act
      executor = new ProgramExecutor('1,0,0,0,99');

      // Assert
      expect(executor.getAtPointer()).toBe(1);
    });

    it('should initialize with number array input', () => {
      // Act
      executor = new ProgramExecutor([1, 0, 0, 0, 99]);

      // Assert
      expect(executor.getAtPointer()).toBe(1);
    });
  });

  describe('memory operations', () => {
    beforeEach(() => {
      executor = new ProgramExecutor([1, 9, 10, 3, 2, 3, 11, 0, 99, 30, 40, 50]);
    });

    it('should read from memory correctly', () => {
      // Assert
      expect(executor.getAtPointer()).toBe(1);

      // Act
      executor.setMemoryPointer(9);

      // Assert
      expect(executor.getAtPointer()).toBe(30);
    });

    it('should write to memory correctly', () => {
      // Act
      executor.set(3, 100);
      executor.setMemoryPointer(3);

      // Assert
      expect(executor.getAtPointer()).toBe(100);
    });

    it('should return 0 for unset memory locations', () => {
      // Act
      executor.setMemoryPointer(100);

      // Assert
      expect(executor.getAtPointer()).toBe(0);
    });
  });

  describe('program execution', () => {
    it('should execute addition program correctly', async () => {
      // Arrange
      executor = new ProgramExecutor('1,0,0,3,99');

      // Act
      await executor.run();
      executor.setMemoryPointer(3);

      // Assert
      expect(executor.getAtPointer()).toBe(2);
    });

    it('should execute multiplication program correctly', async () => {
      // Arrange
      executor = new ProgramExecutor('2,3,0,3,99');

      // Act
      await executor.run();
      executor.setMemoryPointer(3);

      // Assert
      expect(executor.getAtPointer()).toBe(6);
    });

    it('should halt on program end', async () => {
      // Arrange
      executor = new ProgramExecutor('99');

      // Act
      const result = await executor.run();

      // Assert
      expect(result).toBe('FINISHED');
    });
  });
});
