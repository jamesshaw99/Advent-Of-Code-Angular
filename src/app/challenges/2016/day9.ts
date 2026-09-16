import { day } from '../../helpers/day';

const MARKER_PATTERN = /\((\d+)x(\d+)\)/y;

/**
 * Computes the decompressed length of `text` without materialising the expanded string.
 * A `(AxB)` marker consumes the following A characters and counts them B times; when
 * `recursive` is set (format v2) those A characters are themselves decompressed first,
 * so nested markers multiply out rather than being copied literally.
 */
function decompressedLength(text: string, recursive: boolean): number {
  let length = 0;
  let index = 0;

  while (index < text.length) {
    MARKER_PATTERN.lastIndex = index;
    const match = MARKER_PATTERN.exec(text);

    if (match) {
      const [marker, countText, repeatText] = match;
      const count = Number(countText);
      const repeat = Number(repeatText);
      const segmentStart = index + marker.length;
      const segment = text.slice(segmentStart, segmentStart + count);

      length += (recursive ? decompressedLength(segment, true) : segment.length) * repeat;
      index = segmentStart + count;
    } else {
      length++;
      index++;
    }
  }

  return length;
}

export class year2016day9 extends day {
  override title = 'Explosives in Cyberspace';

  override part1(): string {
    return `Decompressed length: ${decompressedLength(this.input[0], false)}`;
  }

  override part2(): string {
    return `Decompressed length using format version two: ${decompressedLength(this.input[0], true)}`;
  }
}
