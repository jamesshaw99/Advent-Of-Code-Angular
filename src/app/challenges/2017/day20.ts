import { day } from "../../helpers/day";
import { add3, Point3 } from "../../helpers/vector3";

interface Particle {
    position: Point3;
    velocity: Point3;
    acceleration: Point3;
}

export class year2017day20 extends day {
    override title = "Particle Swarm";

    override part1(): string {
        const particles = this.parseParticles();

        let closestIndex = 0;
        for (let i = 1; i < particles.length; i++) {
            if (this.compareParticles(particles[i], particles[closestIndex]) < 0) {
                closestIndex = i;
            }
        }

        return `Index of the particle closest to the origin long-term: ${closestIndex}`;
    }

    override part2(): string {
        let particles = this.parseParticles();

        for (let tick = 0; tick < 1000; tick++) {
            particles = particles.map(particle => {
                const velocity = add3(particle.velocity, particle.acceleration);
                const position = add3(particle.position, velocity);
                return { position, velocity, acceleration: particle.acceleration };
            });

            const positionCounts = new Map<string, number>();
            for (const particle of particles) {
                const key = `${particle.position.x},${particle.position.y},${particle.position.z}`;
                positionCounts.set(key, (positionCounts.get(key) ?? 0) + 1);
            }

            particles = particles.filter(particle => {
                const key = `${particle.position.x},${particle.position.y},${particle.position.z}`;
                return positionCounts.get(key) === 1;
            });
        }

        return `Particles remaining after collisions: ${particles.length}`;
    }

    private compareParticles(a: Particle, b: Particle): number {
        const accelDiff = this.manhattanMagnitude(a.acceleration) - this.manhattanMagnitude(b.acceleration);
        if (accelDiff !== 0) return accelDiff;

        const velocityDiff = this.manhattanMagnitude(a.velocity) - this.manhattanMagnitude(b.velocity);
        if (velocityDiff !== 0) return velocityDiff;

        return this.manhattanMagnitude(a.position) - this.manhattanMagnitude(b.position);
    }

    private manhattanMagnitude(vector: Point3): number {
        return Math.abs(vector.x) + Math.abs(vector.y) + Math.abs(vector.z);
    }

    private parseParticles(): Particle[] {
        return this.input.map(line => {
            const numbers = (line.match(/-?\d+/g) ?? []).map(Number);
            const [px, py, pz, vx, vy, vz, ax, ay, az] = numbers;
            return {
                position: { x: px, y: py, z: pz },
                velocity: { x: vx, y: vy, z: vz },
                acceleration: { x: ax, y: ay, z: az },
            };
        });
    }
}
