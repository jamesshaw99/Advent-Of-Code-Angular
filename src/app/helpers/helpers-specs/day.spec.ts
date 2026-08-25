import { day } from '../day';

describe('day Class', () => {
    let instance: day;

    beforeEach(() => {
        instance = new day();
    });

    it('should initialize with an empty input array', () => {
        // Assert
        expect(instance.input).toEqual([]);
    });

    describe('run', () => {
        it('should update input and call methods', async () => {
            // Arrange
            const input = ['test input'];

            vi.spyOn(instance, 'preChallenge');
            vi.spyOn(instance, 'part1').mockReturnValue('result1');
            vi.spyOn(instance, 'part2').mockReturnValue('result2');

            const mockPerformanceNow = vi.fn().mockName('performanceNow');
            mockPerformanceNow.mockReturnValueOnce(1000).mockReturnValueOnce(
            1100).mockReturnValueOnce(
            1200).mockReturnValueOnce(
            1250
            );
            globalThis.performance = { now: mockPerformanceNow } as unknown as Performance;

            // Act
            const result = await instance.run(input);

            // Assert
            expect(instance.input).toBe(input);
            expect(instance.preChallenge).toHaveBeenCalled();
            expect(instance.part1).toHaveBeenCalled();
            expect(instance.part2).toHaveBeenCalled();
            expect(result.part1).toBe('result1');
            expect(result.part2).toBe('result2');

            expect(result.timePart1).toBeCloseTo(100.0, 2);
            expect(result.timePart2).toBeCloseTo(50.0, 2);
        });
    });

    it('should return "not implemented" for part1 by default', () => {
        // Act
        const result = instance.part1();

        // Assert
        expect(result).toBe('not implemented');
    });

    it('should return "not implemented" for part2 by default', () => {
        // Act
        const result = instance.part2();

        // Assert
        expect(result).toBe('not implemented');
    });

    it('should not throw an error in preChallenge()', () => {
        // Act
        const act = () => instance.preChallenge();

        // Assert
        expect(act).not.toThrow();
    });
});
