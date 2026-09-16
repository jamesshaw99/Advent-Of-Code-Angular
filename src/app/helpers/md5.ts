const SHIFTS = Int32Array.from([
  7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22,
  5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20,
  4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23,
  6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21,
]);

const SINE_TABLE = Int32Array.from({ length: 64 }, (_, i) => Math.floor(Math.abs(Math.sin(i + 1)) * 2 ** 32) | 0);

const G_ROUND2 = Int32Array.from([1, 6, 11, 0, 5, 10, 15, 4, 9, 14, 3, 8, 13, 2, 7, 12]);
const G_ROUND3 = Int32Array.from([5, 8, 11, 14, 1, 4, 7, 10, 13, 0, 3, 6, 9, 12, 15, 2]);
const G_ROUND4 = Int32Array.from([0, 7, 14, 5, 12, 3, 10, 1, 8, 15, 6, 13, 4, 11, 2, 9]);

const HEX_CHARS = '0123456789abcdef';

let wordBuffer = new Int32Array(16);

function rotateLeft(value: number, amount: number): number {
  return (value << amount) | (value >>> (32 - amount));
}

/**
 * Packs `input`'s char codes (plus RFC 1321 padding: an `0x80` byte, zero bytes, and the
 * little-endian bit length) directly into 32-bit little-endian words, skipping the
 * intermediate byte-array step a naive implementation would take. `wordBuffer` is a
 * module-level scratch buffer reused (and grown only when too small) across calls, since
 * `md5` is typically called millions of times in a tight loop (door-code/one-time-pad
 * mining) where a fresh allocation per call would dominate runtime.
 * @returns The number of 16-word (64-byte) chunks packed into `wordBuffer`.
 */
function packMessage(input: string): number {
  const length = input.length;
  const totalWords = ((length + 8) >> 6 << 4) + 16;

  if (wordBuffer.length < totalWords) {
    wordBuffer = new Int32Array(totalWords);
  } else {
    wordBuffer.fill(0, 0, totalWords);
  }

  const fullWords = length >> 2;
  for (let i = 0; i < fullWords; i++) {
    const base = i * 4;
    wordBuffer[i] =
      input.charCodeAt(base) |
      (input.charCodeAt(base + 1) << 8) |
      (input.charCodeAt(base + 2) << 16) |
      (input.charCodeAt(base + 3) << 24);
  }

  const tailStart = fullWords * 4;
  const tailLength = length - tailStart;
  let tailWord = 0x80 << (8 * tailLength);
  for (let i = 0; i < tailLength; i++) {
    tailWord |= input.charCodeAt(tailStart + i) << (8 * i);
  }
  wordBuffer[fullWords] = tailWord;

  wordBuffer[totalWords - 2] = (length * 8) >>> 0;

  return totalWords >> 4;
}

/**
 * Computes the RFC 1321 MD5 digest of `input`, processing the message in 512-bit chunks with
 * 32-bit unsigned arithmetic throughout. The 4 rounds are unrolled into separate loops (fixed
 * `f`/`g` formula per round, precomputed `G_ROUND*` tables instead of a per-step modulo) since
 * this runs in mining hot loops (2016 days 5, 14, and 17) called millions of times.
 * @param input Raw string to hash (bytes taken from character codes, so pass ASCII/Latin-1 text).
 * @returns The digest as a lowercase 32-character hex string.
 */
export function md5(input: string): string {
  const chunkCount = packMessage(input);
  const words = wordBuffer;

  let a0 = 0x67452301;
  let b0 = 0xefcdab89;
  let c0 = 0x98badcfe;
  let d0 = 0x10325476;

  for (let chunk = 0; chunk < chunkCount; chunk++) {
    const offset = chunk * 16;
    let a = a0;
    let b = b0;
    let c = c0;
    let d = d0;

    for (let i = 0; i < 16; i++) {
      const f = (b & c) | (~b & d);
      const temp = d;
      d = c;
      c = b;
      const sum = (a + f + SINE_TABLE[i] + words[offset + i]) | 0;
      b = (b + rotateLeft(sum, SHIFTS[i])) | 0;
      a = temp;
    }
    for (let i = 16; i < 32; i++) {
      const f = (d & b) | (~d & c);
      const temp = d;
      d = c;
      c = b;
      const sum = (a + f + SINE_TABLE[i] + words[offset + G_ROUND2[i - 16]]) | 0;
      b = (b + rotateLeft(sum, SHIFTS[i])) | 0;
      a = temp;
    }
    for (let i = 32; i < 48; i++) {
      const f = b ^ c ^ d;
      const temp = d;
      d = c;
      c = b;
      const sum = (a + f + SINE_TABLE[i] + words[offset + G_ROUND3[i - 32]]) | 0;
      b = (b + rotateLeft(sum, SHIFTS[i])) | 0;
      a = temp;
    }
    for (let i = 48; i < 64; i++) {
      const f = c ^ (b | ~d);
      const temp = d;
      d = c;
      c = b;
      const sum = (a + f + SINE_TABLE[i] + words[offset + G_ROUND4[i - 48]]) | 0;
      b = (b + rotateLeft(sum, SHIFTS[i])) | 0;
      a = temp;
    }

    a0 = (a0 + a) | 0;
    b0 = (b0 + b) | 0;
    c0 = (c0 + c) | 0;
    d0 = (d0 + d) | 0;
  }

  return toLittleEndianHex(a0) + toLittleEndianHex(b0) + toLittleEndianHex(c0) + toLittleEndianHex(d0);
}

function toLittleEndianHex(value: number): string {
  const unsigned = value >>> 0;
  let hex = '';
  for (let i = 0; i < 4; i++) {
    const byte = (unsigned >>> (i * 8)) & 0xff;
    hex += HEX_CHARS[byte >> 4] + HEX_CHARS[byte & 0xf];
  }
  return hex;
}
