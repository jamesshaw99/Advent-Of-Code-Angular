import { OpcodeInfo } from './opcode-info';

export enum ParameterMode {
  POSITION = 0,
  IMMEDIATE = 1,
  RELATIVE = 2
}

export class ParameterModeHelper {
  /**
   * Decodes the parameter modes for an instruction's arguments from the leading
   * digits of the raw opcode value (each decimal digit above the two-digit opcode
   * number is one argument's mode, ordered least-significant digit first), padding
   * any unspecified trailing modes with `POSITION`.
   * @param opcode Raw instruction value read from program memory.
   * @returns One parameter mode per argument the opcode expects, in argument order.
   */
  static modesFromRaw(opcode: number): ParameterMode[] {
    const info = OpcodeInfo.recognise(opcode);
    const amount = info.getArgsAmount();
    const modesOnly = Math.floor((opcode - info.getOpcode()) / 100);
    const digits = modesOnly === 0 
      ? []
      : modesOnly.toString()
          .split('')
          .map(Number)
          .reverse();

    const modes: ParameterMode[] = [];
    
    for (const digit of digits) {
      modes.push(this.fromRaw(digit));
    }

    while (modes.length < amount) {
      modes.push(ParameterMode.POSITION);
    }

    return modes;
  }

  static fromRaw(raw: number): ParameterMode {
    return raw in ParameterMode 
      ? raw as ParameterMode 
      : ParameterMode.POSITION;
  }
}
