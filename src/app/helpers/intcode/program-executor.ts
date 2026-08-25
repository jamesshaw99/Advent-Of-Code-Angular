import { IO } from './io';
import { OpcodeInfo } from './opcode-info';
import { ParameterMode } from './parameter-mode';
import { setupOpcodes } from './setup-opcodes';

/**
 * Executes an Intcode program (the virtual machine shared across the 2019 puzzles):
 * holds the program's memory (as a sparse map so out-of-bounds addresses read as 0),
 * an instruction pointer, a relative-mode base pointer, and hooks for the opcode
 * classes to read/write memory and perform I/O.
 */
export class ProgramExecutor {
  private memory = new Map<number, number>();
  private io: IO;
  private relativePointer = 0;
  private memoryPointer = 0;
  private finished = false;
  private paused = false;

  constructor(program: number[] | string, gameMode = false) {
    setupOpcodes();
    
    const numberProgram = typeof program === 'string'
      ? program.split(',').map(s => Number(s.trim()))
      : program;

    numberProgram.forEach((value, index) => {
      this.memory.set(index, value);
    });

    this.io = new IO(this, gameMode);
  }

  /**
   * Executes opcodes starting at the current instruction pointer until the program
   * halts, an opcode pauses it (e.g. blocking on input), or `maxInstructions` is
   * reached — the latter lets a caller run a bounded number of steps and resume later
   * without the VM ever truly stopping.
   * @param maxInstructions Optional cap on the number of opcodes to execute this call.
   * @returns `"FINISHED"` once the run loop exits, regardless of the reason.
   */
  async run(maxInstructions?: number): Promise<string> {
    this.paused = false;
    let executed = 0;

    while (!this.finished && !this.paused) {
      if (maxInstructions !== undefined && executed >= maxInstructions) {
        this.paused = true;
        break;
      }

      const info = OpcodeInfo.recognise(this.getAtPointer());
      const opcode = info.getOpcodeClass();
      await opcode.run(this);
      executed++;
    }
    return "FINISHED";
  }

  reset(): void {
    this.finished = false;
    this.paused = false;
    this.memoryPointer = 0;
  }

  adjustRelativePointer(offset: number): void {
    this.relativePointer += offset;
  }

  pause(): void {
    this.paused = true;
  }

  stop(): void {
    this.finished = true;
  }

  getAtPointer(): number {
    return this.memory.get(this.memoryPointer) ?? 0;
  }

  getWriteAddress(mode: ParameterMode, arg: number): number {
    switch(mode) {
      case ParameterMode.POSITION:
        return arg;
      case ParameterMode.RELATIVE:
        return this.relativePointer + arg;
      case ParameterMode.IMMEDIATE:
        throw new Error("Parameter that you are writing to can't be in immediate mode");
      default:
        throw new Error("Invalid address parameter mode");
    }
  }

  get(mode: ParameterMode, arg: number): number {
    switch(mode) {
      case ParameterMode.POSITION:
        return this.memory.get(arg) ?? 0;
      case ParameterMode.IMMEDIATE:
        return arg;
      case ParameterMode.RELATIVE:
        return this.memory.get(this.relativePointer + arg) ?? 0;
      default:
        throw new Error("Invalid Parameter Mode");
    }
  }

  getAtPointerAndIncrement(): number {
    const value = this.memory.get(this.memoryPointer) ?? 0;
    this.memoryPointer++;
    return value;
  }

  setMemoryPointer(address: number): void {
    this.memoryPointer = address;
  }

  set(address: number, value: number): void {
    this.memory.set(address, value);
  }

  getIo(): IO {
    return this.io;
  }

  hasFinished(): boolean {
    return this.finished;
  }

  getMemory(): Map<number, number> {
    return new Map(this.memory);
  }
}
