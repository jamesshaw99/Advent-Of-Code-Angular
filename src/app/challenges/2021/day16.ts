import { day } from '../../helpers/day';
import { BitReader, hexToBits } from '../../helpers/bitReader';

interface Packet {
  version: number;
  typeId: number;
  value?: number;
  subPackets?: Packet[];
}

export class year2021day16 extends day {
  override title = "Packet Decoder";
  private rootPacket!: Packet;

  override preChallenge(): void {
    this.rootPacket = this.parsePacket(new BitReader(hexToBits(this.input[0])));
  }

  override part1(): string {
    return `Sum of version numbers: ${this.sumVersions(this.rootPacket)}`;
  }

  override part2(): string {
    return `Evaluated expression: ${this.evaluate(this.rootPacket)}`;
  }

  private parsePacket(reader: BitReader): Packet {
    const version = reader.readBits(3);
    const typeId = reader.readBits(3);

    if (typeId === 4) {
      return { version, typeId, value: this.parseLiteralValue(reader) };
    }

    return { version, typeId, subPackets: this.parseSubPackets(reader) };
  }

  private parseLiteralValue(reader: BitReader): number {
    let value = 0;
    let moreGroups = true;

    while (moreGroups) {
      const group = reader.readBits(5);
      moreGroups = (group & 0b10000) !== 0;
      value = value * 16 + (group & 0b01111);
    }

    return value;
  }

  private parseSubPackets(reader: BitReader): Packet[] {
    const lengthTypeId = reader.readBits(1);
    const subPackets: Packet[] = [];

    if (lengthTypeId === 0) {
      const totalLength = reader.readBits(15);
      const targetRemaining = reader.remaining - totalLength;

      while (reader.remaining > targetRemaining) {
        subPackets.push(this.parsePacket(reader));
      }
    } else {
      const subPacketCount = reader.readBits(11);

      for (let i = 0; i < subPacketCount; i++) {
        subPackets.push(this.parsePacket(reader));
      }
    }

    return subPackets;
  }

  private sumVersions(packet: Packet): number {
    const subPacketSum = (packet.subPackets ?? []).reduce((sum, subPacket) => sum + this.sumVersions(subPacket), 0);
    return packet.version + subPacketSum;
  }

  private evaluate(packet: Packet): number {
    if (packet.typeId === 4) {
      return packet.value ?? 0;
    }

    const values = (packet.subPackets ?? []).map((subPacket) => this.evaluate(subPacket));

    switch (packet.typeId) {
      case 0:
        return values.reduce((sum, value) => sum + value, 0);
      case 1:
        return values.reduce((product, value) => product * value, 1);
      case 2:
        return Math.min(...values);
      case 3:
        return Math.max(...values);
      case 5:
        return values[0] > values[1] ? 1 : 0;
      case 6:
        return values[0] < values[1] ? 1 : 0;
      case 7:
        return values[0] === values[1] ? 1 : 0;
      default:
        return 0;
    }
  }
}
