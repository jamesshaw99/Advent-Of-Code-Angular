import { day } from '../../helpers/day';

type Instruction =
  | { op: 'swapPosition'; x: number; y: number }
  | { op: 'swapLetter'; x: string; y: string }
  | { op: 'rotate'; direction: 'left' | 'right'; steps: number }
  | { op: 'rotateOnLetter'; letter: string }
  | { op: 'reverse'; x: number; y: number }
  | { op: 'move'; x: number; y: number };

function parseInstruction(line: string): Instruction {
  let match = line.match(/^swap position (\d+) with position (\d+)$/);
  if (match) {
    return { op: 'swapPosition', x: Number(match[1]), y: Number(match[2]) };
  }

  match = line.match(/^swap letter (\w) with letter (\w)$/);
  if (match) {
    return { op: 'swapLetter', x: match[1], y: match[2] };
  }

  match = line.match(/^rotate (left|right) (\d+) steps?$/);
  if (match) {
    return { op: 'rotate', direction: match[1] as 'left' | 'right', steps: Number(match[2]) };
  }

  match = line.match(/^rotate based on position of letter (\w)$/);
  if (match) {
    return { op: 'rotateOnLetter', letter: match[1] };
  }

  match = line.match(/^reverse positions (\d+) through (\d+)$/);
  if (match) {
    return { op: 'reverse', x: Number(match[1]), y: Number(match[2]) };
  }

  match = line.match(/^move position (\d+) to position (\d+)$/);
  if (match) {
    return { op: 'move', x: Number(match[1]), y: Number(match[2]) };
  }

  throw new Error(`Unrecognised instruction: ${line}`);
}

function rotate(chars: string[], direction: 'left' | 'right', steps: number): string[] {
  const shift = ((direction === 'left' ? steps : -steps) % chars.length + chars.length) % chars.length;
  return chars.slice(shift).concat(chars.slice(0, shift));
}

function applyForward(chars: string[], instruction: Instruction): string[] {
  switch (instruction.op) {
    case 'swapPosition': {
      const next = [...chars];
      [next[instruction.x], next[instruction.y]] = [next[instruction.y], next[instruction.x]];
      return next;
    }
    case 'swapLetter': {
      const x = chars.indexOf(instruction.x);
      const y = chars.indexOf(instruction.y);
      const next = [...chars];
      [next[x], next[y]] = [next[y], next[x]];
      return next;
    }
    case 'rotate':
      return rotate(chars, instruction.direction, instruction.steps);
    case 'rotateOnLetter': {
      const index = chars.indexOf(instruction.letter);
      const steps = 1 + index + (index >= 4 ? 1 : 0);
      return rotate(chars, 'right', steps);
    }
    case 'reverse': {
      const next = [...chars];
      let left = instruction.x;
      let right = instruction.y;
      while (left < right) {
        [next[left], next[right]] = [next[right], next[left]];
        left++;
        right--;
      }
      return next;
    }
    case 'move': {
      const next = [...chars];
      const [letter] = next.splice(instruction.x, 1);
      next.splice(instruction.y, 0, letter);
      return next;
    }
  }
}

function applyBackward(chars: string[], instruction: Instruction): string[] {
  switch (instruction.op) {
    case 'swapPosition':
    case 'swapLetter':
    case 'reverse':
      return applyForward(chars, instruction);
    case 'rotate':
      return rotate(chars, instruction.direction === 'left' ? 'right' : 'left', instruction.steps);
    case 'move':
      return applyForward(chars, { op: 'move', x: instruction.y, y: instruction.x });
    case 'rotateOnLetter': {
      for (let steps = 0; steps < chars.length; steps++) {
        const candidate = rotate(chars, 'left', steps);
        if (applyForward(candidate, instruction).join('') === chars.join('')) {
          return candidate;
        }
      }
      return chars;
    }
  }
}

export class year2016day21 extends day {
  override title = 'Scrambled Letters and Hash';

  override part1(): string {
    return `Scrambled password: ${this.scramble('abcdefgh')}`;
  }

  override part2(): string {
    return `Unscrambled password: ${this.unscramble('fbgdceah')}`;
  }

  scramble(password: string): string {
    const instructions = this.input.map(parseInstruction);
    return instructions.reduce((chars, instruction) => applyForward(chars, instruction), [...password]).join('');
  }

  unscramble(password: string): string {
    const instructions = this.input.map(parseInstruction);
    return instructions
      .reduceRight((chars, instruction) => applyBackward(chars, instruction), [...password])
      .join('');
  }
}
