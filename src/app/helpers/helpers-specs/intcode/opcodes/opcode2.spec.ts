import type { MockedObject } from "vitest";
import { OpcodeInfo } from "../../../intcode/opcode-info";
import { Opcode2 } from "../../../intcode/opcodes/opcode2";
import { ParameterModeHelper } from "../../../intcode/parameter-mode";
import { ProgramExecutor } from "../../../intcode/program-executor";

describe('Opcode2', () => {
    let opcode: Opcode2;
    let mockExecutor: MockedObject<ProgramExecutor>;

    beforeEach(() => {
        opcode = new Opcode2();

        mockExecutor = {
            getAtPointerAndIncrement: vi.fn().mockName("ProgramExecutor.getAtPointerAndIncrement"),
            set: vi.fn().mockName("ProgramExecutor.set"),
            get: vi.fn().mockName("ProgramExecutor.get"),
            getWriteAddress: vi.fn().mockName("ProgramExecutor.getWriteAddress")
        } as unknown as MockedObject<ProgramExecutor>;
    });

    describe('run', () => {
        it('should execute multiplication with position mode parameters', async () => {
            // Arrange
            const rawCode = 2;
            const arg1 = 5;
            const arg2 = 6;
            const arg3 = 7;
            const value1 = 10;
            const value2 = 20;
            const expectedProduct = 200;
            const writeAddress = 7;

            mockExecutor.getAtPointerAndIncrement.mockReturnValueOnce(rawCode).mockReturnValueOnce(arg1).mockReturnValueOnce(arg2).mockReturnValueOnce(arg3);
            mockExecutor.get.mockReturnValueOnce(value1).mockReturnValueOnce(value2);
            mockExecutor.getWriteAddress.mockReturnValue(writeAddress);

            vi.spyOn(ParameterModeHelper, 'modesFromRaw').mockReturnValue([0, 0, 0]);
            vi.spyOn(opcode, 'getOpcodeInfo').mockReturnValue({ getArgsAmount: () => 3 } as OpcodeInfo);

            // Act
            await opcode.run(mockExecutor);

            // Assert
            expect(mockExecutor.getAtPointerAndIncrement).toHaveBeenCalledTimes(4);
            expect(ParameterModeHelper.modesFromRaw).toHaveBeenCalledWith(rawCode);
            expect(mockExecutor.get).toHaveBeenCalledWith(0, arg1);
            expect(mockExecutor.get).toHaveBeenCalledWith(0, arg2);
            expect(mockExecutor.getWriteAddress).toHaveBeenCalledWith(0, arg3);
            expect(mockExecutor.set).toHaveBeenCalledWith(writeAddress, expectedProduct);
        });

        it('should execute multiplication with immediate mode parameters', async () => {
            // Arrange
            const rawCode = 1102;
            const arg1 = 5;
            const arg2 = 4;
            const arg3 = 7;
            const writeAddress = 7;

            mockExecutor.getAtPointerAndIncrement.mockReturnValueOnce(rawCode).mockReturnValueOnce(arg1).mockReturnValueOnce(arg2).mockReturnValueOnce(arg3);
            mockExecutor.get.mockReturnValueOnce(arg1).mockReturnValueOnce(arg2);
            mockExecutor.getWriteAddress.mockReturnValue(writeAddress);

            vi.spyOn(ParameterModeHelper, 'modesFromRaw').mockReturnValue([1, 1, 0]);
            vi.spyOn(opcode, 'getOpcodeInfo').mockReturnValue({ getArgsAmount: () => 3 } as OpcodeInfo);

            // Act
            await opcode.run(mockExecutor);

            // Assert
            expect(mockExecutor.get).toHaveBeenCalledWith(1, arg1);
            expect(mockExecutor.get).toHaveBeenCalledWith(1, arg2);
            expect(mockExecutor.getWriteAddress).toHaveBeenCalledWith(0, arg3);
            expect(mockExecutor.set).toHaveBeenCalledWith(writeAddress, 20);
        });

        it('should execute multiplication with mixed parameter modes', async () => {
            // Arrange
            const rawCode = 1002;
            const arg1 = 6;
            const arg2 = 8;
            const arg3 = 9;
            const value2 = 7;
            const writeAddress = 9;

            mockExecutor.getAtPointerAndIncrement.mockReturnValueOnce(rawCode).mockReturnValueOnce(arg1).mockReturnValueOnce(arg2).mockReturnValueOnce(arg3);
            mockExecutor.get.mockReturnValueOnce(arg1).mockReturnValueOnce(value2);
            mockExecutor.getWriteAddress.mockReturnValue(writeAddress);

            vi.spyOn(ParameterModeHelper, 'modesFromRaw').mockReturnValue([1, 0, 0]);
            vi.spyOn(opcode, 'getOpcodeInfo').mockReturnValue({ getArgsAmount: () => 3 } as OpcodeInfo);

            // Act
            await opcode.run(mockExecutor);

            // Assert
            expect(mockExecutor.get).toHaveBeenCalledWith(1, arg1);
            expect(mockExecutor.get).toHaveBeenCalledWith(0, arg2);
            expect(mockExecutor.set).toHaveBeenCalledWith(writeAddress, 42);
        });

        it.each([
            { description: 'should handle zero multiplication correctly', value1: 0, value2: 100, expectedProduct: 0 },
            { description: 'should handle negative number multiplication correctly', value1: -10, value2: 5, expectedProduct: -50 },
            { description: 'should handle multiplication by one correctly', value1: 42, value2: 1, expectedProduct: 42 },
            { description: 'should handle large number multiplication', value1: 999, value2: 1000, expectedProduct: 999000 },
        ])('$description', async ({ value1, value2, expectedProduct }) => {
            // Arrange
            const rawCode = 2;
            const args = [5, 6, 7];

            mockExecutor.getAtPointerAndIncrement.mockReturnValueOnce(rawCode).mockReturnValueOnce(args[0]).mockReturnValueOnce(args[1]).mockReturnValueOnce(args[2]);
            mockExecutor.get.mockReturnValueOnce(value1).mockReturnValueOnce(value2);
            mockExecutor.getWriteAddress.mockReturnValue(7);

            vi.spyOn(ParameterModeHelper, 'modesFromRaw').mockReturnValue([0, 0, 0]);
            vi.spyOn(opcode, 'getOpcodeInfo').mockReturnValue({ getArgsAmount: () => 3 } as OpcodeInfo);

            // Act
            await opcode.run(mockExecutor);

            // Assert
            expect(mockExecutor.set).toHaveBeenCalledWith(7, expectedProduct);
        });

        it('should call getOpcodeInfo to determine argument count', async () => {
            // Arrange
            const rawCode = 2;
            const mockOpcodeInfo = {
                getArgsAmount: vi.fn().mockName("OpcodeInfo.getArgsAmount")
            };
            mockOpcodeInfo.getArgsAmount.mockReturnValue(3);

            mockExecutor.getAtPointerAndIncrement.mockReturnValueOnce(rawCode).mockReturnValueOnce(1).mockReturnValueOnce(2).mockReturnValueOnce(3);
            mockExecutor.get.mockReturnValueOnce(10).mockReturnValueOnce(20);
            mockExecutor.getWriteAddress.mockReturnValue(3);

            vi.spyOn(ParameterModeHelper, 'modesFromRaw').mockReturnValue([0, 0, 0]);
            vi.spyOn(opcode, 'getOpcodeInfo').mockReturnValue(mockOpcodeInfo as unknown as OpcodeInfo);

            // Act
            await opcode.run(mockExecutor);

            // Assert
            expect(opcode.getOpcodeInfo).toHaveBeenCalled();
            expect(mockOpcodeInfo.getArgsAmount).toHaveBeenCalled();
        });
    });

    describe('getOpcodeInfo', () => {
        it('should return MULTIPLY opcode info', () => {
            // Act
            const result = opcode.getOpcodeInfo();

            // Assert
            expect(result).toBe(OpcodeInfo.MULTIPLY);
        });
    });
});
