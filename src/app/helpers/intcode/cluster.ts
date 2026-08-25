import { ProgramExecutor } from './program-executor';

const STEP_BUDGET = 1000;

/**
 * A network of Intcode machines (day 23's NAT puzzle) addressed 0..n-1, where each
 * node's output triples are routed as `(destinationAddress, x, y)` packets to other
 * nodes, or to a NAT relay at address 255 when the network goes idle.
 */
export class Cluster {
  private nodes: ProgramExecutor[] = [];

  /**
   * @param program The Intcode program source, loaded identically onto every node.
   * @param nodesAmount Number of nodes to boot, each pre-seeded with its own address as input.
   */
  constructor(program: string, nodesAmount: number) {
    for (let i = 0; i < nodesAmount; i++) {
      const node = new ProgramExecutor(program);
      node.getIo().setEmptyInputValue(-1);
      node.getIo().enableOutputInterrupt(true);
      node.getIo().addInput(i);
      this.nodes.push(node);
    }
  }

  getFirstNode(): ProgramExecutor {
    return this.getNode(0);
  }

  getLastNode(): ProgramExecutor {
    return this.getNode(this.getSize() - 1);
  }

  getNode(index: number): ProgramExecutor {
    return this.nodes[index];
  }

  getSize(): number {
    return this.nodes.length;
  }

  /**
   * Drives every node forward in rounds, forwarding output packets to their addressed
   * node (or capturing them as the latest NAT packet when addressed to 255). When a
   * full round produces no packets at all, the network is idle: the last NAT packet is
   * resent to node 0, which is how the simulation continues past a dead end.
   * @param onNatReceive Called whenever the NAT (address 255) receives a packet; return `true` to stop the run.
   * @param onIdleResend Called just before an idle-triggered resend to node 0; return `true` to stop the run.
   */
  async runNetwork(
    onNatReceive: (x: number, y: number) => boolean,
    onIdleResend?: (x: number, y: number) => boolean
  ): Promise<void> {
    let natPacket: [number, number] | null = null;

    while (true) {
      let anyPacket = false;

      for (const node of this.nodes) {
        const packet = await this.collectPacket(node);
        if (!packet) {
          continue;
        }

        anyPacket = true;
        const [address, x, y] = packet;

        if (address === 255) {
          natPacket = [x, y];
          if (onNatReceive(x, y)) {
            return;
          }
        } else {
          this.nodes[address].getIo().addInput(x);
          this.nodes[address].getIo().addInput(y);
        }
      }

      if (!anyPacket && natPacket && this.nodes.every(node => !node.getIo().hasPendingInput())) {
        const [x, y] = natPacket;
        if (onIdleResend?.(x, y)) {
          return;
        }
        this.nodes[0].getIo().addInput(x);
        this.nodes[0].getIo().addInput(y);
      }
    }
  }

  private async collectPacket(node: ProgramExecutor): Promise<[number, number, number] | null> {
    const outputs: number[] = [];
    for (let i = 0; i < 3; i++) {
      const before = node.getIo().getOutputsLogLength();
      await node.run(STEP_BUDGET);
      if (node.getIo().getOutputsLogLength() === before) {
        return null;
      }
      outputs.push(node.getIo().getLastOutput());
    }
    return outputs as [number, number, number];
  }
}
