import { day } from '../../helpers/day';

interface AddressSegments {
  supernets: string[];
  hypernets: string[];
}

function splitSegments(address: string): AddressSegments {
  const supernets: string[] = [];
  const hypernets: string[] = [];

  let insideBrackets = false;
  let segment = '';
  for (const char of address) {
    if (char === '[' || char === ']') {
      (insideBrackets ? hypernets : supernets).push(segment);
      segment = '';
      insideBrackets = char === '[';
    } else {
      segment += char;
    }
  }
  supernets.push(segment);

  return { supernets, hypernets };
}

function hasAbba(segment: string): boolean {
  for (let i = 0; i + 3 < segment.length; i++) {
    if (
      segment[i] === segment[i + 3] &&
      segment[i + 1] === segment[i + 2] &&
      segment[i] !== segment[i + 1]
    ) {
      return true;
    }
  }
  return false;
}

function findAbas(segment: string): string[] {
  const abas: string[] = [];
  for (let i = 0; i + 2 < segment.length; i++) {
    if (segment[i] === segment[i + 2] && segment[i] !== segment[i + 1]) {
      abas.push(segment.slice(i, i + 3));
    }
  }
  return abas;
}

export class year2016day7 extends day {
  override title = 'Internet Protocol Version 7';

  override part1(): string {
    const supportsTls = this.input.filter(address => {
      const { supernets, hypernets } = splitSegments(address);
      return supernets.some(hasAbba) && !hypernets.some(hasAbba);
    }).length;

    return `IPs supporting TLS: ${supportsTls}`;
  }

  override part2(): string {
    const supportsSsl = this.input.filter(address => {
      const { supernets, hypernets } = splitSegments(address);
      const abas = supernets.flatMap(findAbas);
      return abas.some(aba => {
        const bab = `${aba[1]}${aba[0]}${aba[1]}`;
        return hypernets.some(hypernet => hypernet.includes(bab));
      });
    }).length;

    return `IPs supporting SSL: ${supportsSsl}`;
  }
}
