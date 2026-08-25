import type { MockedObject } from "vitest";
import { IO } from '../../../intcode/io';
import { OpcodeInfo } from '../../../intcode/opcode-info';
import { Opcode4 } from '../../../intcode/opcodes/opcode4';
import { ParameterModeHelper } from '../../../intcode/parameter-mode';
import { ProgramExecutor } from '../../../intcode/program-executor';

describe('Opcode4', () => {
    let opcode: Opcode4;
    let mockExecutor: MockedObject<ProgramExecutor>;
    let mockIo: MockedObject<IO>;

    beforeEach(() => {
        opcode = new Opcode4();

        mockIo = {
            out: vi.fn().mockName("IO.out")
        } as unknown as MockedObject<IO>;

        mockExecutor = {
            getAtPointerAndIncrement: vi.fn().mockName("ProgramExecutor.getAtPointerAndIncrement"),
            get: vi.fn().mockName("ProgramExecutor.get"),
            getIo: vi.fn().mockName("ProgramExecutor.getIo")
        } as unknown as MockedObject<ProgramExecutor>;

        mockExecutor.getIo.mockReturnValue(mockIo);
    });

    describe('run', () => {
        it('should output value in position mode', async () => {
            // Arrange
            const rawCode = 4;
            const argument = 5;
            const valueAtPosition = 42;

            mockExecutor.getAtPointerAndIncrement.mockReturnValueOnce(rawCode).mockReturnValueOnce(argument);
            mockExecutor.get.mockReturnValue(valueAtPosition);

            vi.spyOn(ParameterModeHelper, 'modesFromRaw').mockReturnValue([0]);

            // Act
            await opcode.run(mockExecutor);

            // Assert
            expect(mockExecutor.getAtPointerAndIncrement).toHaveBeenCalledTimes(2);
            expect(ParameterModeHelper.modesFromRaw).toHaveBeenCalledWith(rawCode);
            expect(mockExecutor.get).toHaveBeenCalledWith(0, argument);
            expect(mockExecutor.getIo).toHaveBeenCalled();
            expect(mockIo.out).toHaveBeenCalledWith(valueAtPosition);
        });

        it('should output value in immediate mode', async () => {
            // Arrange
            const rawCode = 104;
            const argument = 99;
            const immediateValue = 99;

            mockExecutor.getAtPointerAndIncrement.mockReturnValueOnce(rawCode).mockReturnValueOnce(argument);
            mockExecutor.get.mockReturnValue(immediateValue);

            vi.spyOn(ParameterModeHelper, 'modesFromRaw').mockReturnValue([1]);

            // Act
            await opcode.run(mockExecutor);

            // Assert
            expect(mockExecutor.getAtPointerAndIncrement).toHaveBeenCalledTimes(2);
            expect(ParameterModeHelper.modesFromRaw).toHaveBeenCalledWith(rawCode);
            expect(mockExecutor.get).toHaveBeenCalledWith(1, argument);
            expect(mockIo.out).toHaveBeenCalledWith(immediateValue);
        });

        it.each([
            { description: 'should handle zero output value', argument: 0, outputValue: 0 },
            { description: 'should handle negative output value', argument: 7, outputValue: -456 },
            { description: 'should handle large output values', argument: 15, outputValue: 1234567 },
            { description: 'should call output method synchronously', argument: 8, outputValue: 77 },
        ])('$description', async ({ argument, outputValue }) => {
            // Arrange
            const rawCode = 4;

            mockExecutor.getAtPointerAndIncrement.mockReturnValueOnce(rawCode).mockReturnValueOnce(argument);
            mockExecutor.get.mockReturnValue(outputValue);

            vi.spyOn(ParameterModeHelper, 'modesFromRaw').mockReturnValue([0]);

            // Act
            await opcode.run(mockExecutor);

            // Assert
            expect(mockIo.out).toHaveBeenCalledWith(outputValue);
        });

        it('should handle output errors if thrown synchronously', async () => {
            // Arrange
            const rawCode = 4;
            const argument = 5;
            const outputValue = 123;
            const error = new Error('Output error');

            mockExecutor.getAtPointerAndIncrement.mockReturnValueOnce(rawCode).mockReturnValueOnce(argument);
            mockExecutor.get.mockReturnValue(outputValue);
            mockIo.out.mockImplementation(() => {
                throw error;
            });

            vi.spyOn(ParameterModeHelper, 'modesFromRaw').mockReturnValue([0]);

            // Act & Assert
            await expect(opcode.run(mockExecutor)).rejects.toEqual(error);
            expect(mockIo.out).toHaveBeenCalledWith(outputValue);
        });

        it('should only use the first parameter mode from modes array', async () => {
            // Arrange
            const rawCode = 104;
            const argument = 12;
            const outputValue = 88;

            mockExecutor.getAtPointerAndIncrement.mockReturnValueOnce(rawCode).mockReturnValueOnce(argument);
            mockExecutor.get.mockReturnValue(outputValue);

            vi.spyOn(ParameterModeHelper, 'modesFromRaw').mockReturnValue([1, 0, 1]);

            // Act
            await opcode.run(mockExecutor);

            // Assert
            expect(mockExecutor.get).toHaveBeenCalledWith(1, argument);
        });
    });

    describe('getOpcodeInfo', () => {
        it('should return OUTPUT opcode info', () => {
            // Act
            const result = opcode.getOpcodeInfo();

            // Assert
            expect(result).toBe(OpcodeInfo.OUTPUT);
        });
    });
});
