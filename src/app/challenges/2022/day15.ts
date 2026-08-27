import { day } from "../../helpers/day";
import { manhattanDistance } from "../../helpers/grid";
import { mergeIntervals } from "../../helpers/intervalUtils";

interface Sensor {
    x: number;
    y: number;
    beaconX: number;
    beaconY: number;
    radius: number;
}

export class year2022day15 extends day {
  override title = "Beacon Exclusion Zone";
    override part1(): string {
        return `Positions without a beacon: ${this.countExcludedOnRow(2000000)}`;
    }

    override part2(): string {
        return `Tuning frequency: ${this.findDistressBeacon(4000000)}`;
    }

    private countExcludedOnRow(row: number): number {
        const sensors = this.parseSensors();
        const intervals = this.coveredIntervals(sensors, row);
        const covered = intervals.reduce((sum, [start, end]) => sum + (end - start + 1), 0);

        const beaconsOnRow = new Set(
            sensors.filter((sensor) => sensor.beaconY === row).map((sensor) => sensor.beaconX)
        );
        const beaconsInCoveredRange = Array.from(beaconsOnRow).filter((x) =>
            intervals.some(([start, end]) => x >= start && x <= end)
        );

        return covered - beaconsInCoveredRange.length;
    }

    private findDistressBeacon(bound: number): number {
        const sensors = this.parseSensors();

        for (let row = 0; row <= bound; row++) {
            const intervals = mergeIntervals(
                this.coveredIntervals(sensors, row).map(([start, end]): [number, number] => [
                    Math.max(start, 0),
                    Math.min(end, bound),
                ])
            );

            if (intervals.length > 1) {
                const x = intervals[0][1] + 1;
                return x * 4000000 + row;
            }
        }

        throw new Error('No gap found for the distress beacon');
    }

    private coveredIntervals(sensors: Sensor[], row: number): [number, number][] {
        const intervals = sensors
            .map((sensor): [number, number] | undefined => {
                const spread = sensor.radius - Math.abs(sensor.y - row);
                if (spread < 0) {
                    return undefined;
                }
                return [sensor.x - spread, sensor.x + spread];
            })
            .filter((interval): interval is [number, number] => interval !== undefined);

        return mergeIntervals(intervals);
    }

    private parseSensors(): Sensor[] {
        return this.input.map((line) => {
            const [, x, y, beaconX, beaconY] = Array.from(
                line.match(/x=(-?\d+), y=(-?\d+).*x=(-?\d+), y=(-?\d+)/)!
            ).map(Number);

            return {
                x,
                y,
                beaconX,
                beaconY,
                radius: manhattanDistance(x, y, beaconX, beaconY),
            };
        });
    }
}
