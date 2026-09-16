import type { Mock, MockedObject } from "vitest";
import { TestBed } from '@angular/core/testing';
import { provideHttpClientTesting, HttpTestingController, } from '@angular/common/http/testing';
import { RunnerService } from '../runner.service';
import { InputService } from '../input.service';
import { challengesByYear } from '../../helpers/challenge-definitions';
import { provideHttpClient, withXhr } from '@angular/common/http';
import { of, throwError } from 'rxjs';
import { RunnerResults } from '../../models/RunnerResults';
import { day } from '../../helpers/day';

describe('RunnerService', () => {
    let service: RunnerService;
    let inputService: MockedObject<InputService>;
    let httpMock: HttpTestingController;
    let mockChallengesByYear: Record<number, Record<number, day>>;

    beforeEach(() => {
        inputService = {
            loadInput: vi.fn().mockName("InputService.loadInput"),
            loadAllInputs: vi.fn().mockName("InputService.loadAllInputs")
        } as unknown as MockedObject<InputService>;

        mockChallengesByYear = {
            2024: {
                1: (() => {
                    const instance = new day();
                    vi.spyOn(instance, 'run').mockResolvedValue({
                        part1: 'result1',
                        part2: 'result1',
                        timePart1: 0,
                        timePart2: 0,
                    });
                    return instance;
                })(),
                2: (() => {
                    const instance = new day();
                    vi.spyOn(instance, 'run').mockResolvedValue({
                        part1: 'result2',
                        part2: 'result2',
                        timePart1: 0,
                        timePart2: 0,
                    });
                    return instance;
                })(),
                3: (() => {
                    const instance = new day();
                    vi.spyOn(instance, 'run').mockResolvedValue({
                        part1: 'result3',
                        part2: 'result3',
                        timePart1: 0,
                        timePart2: 0,
                    });
                    return instance;
                })(),
            },
        };

        TestBed.configureTestingModule({
            providers: [
                RunnerService,
                { provide: InputService, useValue: inputService },
                provideHttpClient(withXhr()),
                provideHttpClientTesting(),
            ],
        });

        service = TestBed.inject(RunnerService);
        httpMock = TestBed.inject(HttpTestingController);

        service.challenges = {};
        service.initializeChallenges(mockChallengesByYear);
    });

    afterEach(() => {
        httpMock.verify();
    });

    describe('initializeChallenges', () => {
        it('should initialize challenges from challengesByYear', () => {
            // Act
            service.initializeChallenges(mockChallengesByYear);

            // Assert
            expect(service['challenges'][2024][1]).toBeDefined();
            expect(service['challenges'][2024][2]).toBeDefined();
        });
    });

    describe('getYears', () => {
        it('should return years with challenges', () => {
            // Arrange
            service.initializeChallenges(challengesByYear);

            // Act
            const years = service.getYears();

            // Assert
            expect(years.length).toBeGreaterThan(0);
        });
    });

    describe('runAllChallenges', () => {
        interface FakeWorker {
            postMessage: Mock;
            terminate: Mock;
            onmessage: ((ev: MessageEvent) => void) | null;
            onerror: ((ev: ErrorEvent) => void) | null;
            lastMessage?: { year: number; day: number; input: string[] };
        }

        it('fetches all inputs via one batch call, then runs every challenge concurrently', async () => {
            // Arrange
            const year = 2024;
            const workers: FakeWorker[] = [];
            window.Worker ??= class { } as unknown as typeof Worker;
            vi.spyOn(window, 'Worker').mockImplementation(function (this: FakeWorker) {
                this.postMessage = vi.fn((msg) => { this.lastMessage = msg; });
                this.terminate = vi.fn();
                this.onmessage = null;
                this.onerror = null;
                workers.push(this);
                return this;
            } as unknown as typeof Worker);

            inputService.loadAllInputs.mockReturnValue(of({
                1: ['input1'],
                2: ['input2'],
                3: ['input3'],
            }));

            const mockResults: Record<number, RunnerResults> = {
                1: { day: 1, part1: 'result1', part2: 'result2', timePart1: 0, timePart2: 0 },
                2: { day: 2, part1: 'result1', part2: 'result2', timePart1: 0, timePart2: 0 },
                3: { day: 3, part1: 'result1', part2: 'result2', timePart1: 0, timePart2: 0 },
            };

            // Act
            const emittedResults: RunnerResults[] = [];
            const subject = await service.runAllChallenges(year);
            subject.subscribe((result) => emittedResults.push(result));

            // Let the microtask queue flush so every day's worker gets created and posted to concurrently.
            await Promise.resolve();
            await Promise.resolve();

            // Assert every day's input was fetched via the single batch call, not per-day requests.
            expect(inputService.loadAllInputs).toHaveBeenCalledWith(year, [1, 2, 3]);
            expect(workers.length).toBe(3);

            // Resolve all three workers "at once" to confirm execution is still fully concurrent.
            workers.forEach((worker) => {
                const day = worker.lastMessage!.day;
                worker.onmessage?.({ data: mockResults[day] } as MessageEvent);
            });

            await Promise.resolve();
            await Promise.resolve();

            // Assert
            expect(emittedResults.length).toBe(3);
            expect(emittedResults.map((r) => r.day).sort()).toEqual([1, 2, 3]);
            expect(emittedResults).toEqual(expect.arrayContaining(Object.values(mockResults)));
        });

        it('reports a per-day error and continues when a day has no input', async () => {
            // Arrange
            const year = 2024;
            window.Worker ??= class { } as unknown as typeof Worker;
            vi.spyOn(window, 'Worker').mockImplementation(function (this: FakeWorker) {
                this.postMessage = vi.fn((msg) => { this.lastMessage = msg; });
                this.terminate = vi.fn();
                this.onmessage = null;
                this.onerror = null;
                return this;
            } as unknown as typeof Worker);

            inputService.loadAllInputs.mockReturnValue(of({
                1: null,
                2: ['input2'],
                3: ['input3'],
            }));

            // Act
            const emittedResults: RunnerResults[] = [];
            const subject = await service.runAllChallenges(year);
            subject.subscribe((result) => emittedResults.push(result));

            await Promise.resolve();
            await Promise.resolve();

            // Assert
            const dayOneResult = emittedResults.find((r) => r.day === 1);
            expect(dayOneResult?.part1).toContain('Error');
        });
    });

    describe('runChallenge', () => {
        let workerSpy: Mock<typeof Worker>;
        let mockWorker: Worker;

        beforeEach(() => {
            mockWorker = {
                postMessage: vi.fn().mockName('postMessage'),
                terminate: vi.fn().mockName('terminate'),
                onmessage: null,
                onerror: null,
            } as unknown as Worker;

            window.Worker ??= class { } as unknown as typeof Worker;
            workerSpy = vi.spyOn(window, 'Worker').mockImplementation(class {
                constructor() { return mockWorker; }
            } as unknown as typeof Worker);
        });

        it('should return a default message if no challenge is implemented', async () => {
            // Arrange
            const year = 2024;
            const day = 99;

            // Act
            const result = await service.runChallenge(year, day);

            // Assert
            expect(result).toEqual({
                part1: `No challenge implemented for Day ${day} of ${year}`,
                part2: `No challenge implemented for Day ${day} of ${year}`,
                timePart1: 0,
                timePart2: 0,
            });
        });

        it('should resolve with worker result when input is loaded successfully', async () => {
            // Arrange
            inputService.loadInput.mockReturnValue(of(['test input']));

            const mockWorkerResult = {
                part1: 'result1',
                part2: 'result2',
                timePart1: 123,
                timePart2: 456,
            };

            setTimeout(() => {
                if (mockWorker.onmessage) {
                    mockWorker.onmessage({ data: mockWorkerResult } as MessageEvent);
                }
            }, 10);

            // Act
            const result = await service.runChallenge(2024, 1);

            // Assert
            expect(workerSpy).toHaveBeenCalled();
            expect(mockWorker.postMessage).toHaveBeenCalledWith(
                {
                    year: 2024,
                    day: 1,
                    input: ['test input'],
                    miningPorts: [],
                },
                []
            );
            expect(result).toEqual(mockWorkerResult);
            expect(mockWorker.terminate).toHaveBeenCalled();
        });

        it('should reject with an error message if the worker fails', async () => {
            // Arrange
            inputService.loadInput.mockReturnValue(of(['test input']));

            setTimeout(() => {
                if (mockWorker.onerror) {
                    mockWorker.onerror({
                        message: 'Worker error occurred',
                    } as ErrorEvent);
                }
            }, 10);

            // Act & Assert
            await expect(service.runChallenge(2024, 1)).rejects.toEqual({ message: 'Worker error occurred' });
            expect(mockWorker.terminate).toHaveBeenCalled();
        });

        it('should reject if inputService.loadInput fails', async () => {
            // Arrange
            inputService.loadInput.mockReturnValue(throwError(() => 'Input loading error'));

            // Act & Assert
            await expect(service.runChallenge(2024, 1)).rejects.toEqual('Input loading failed: Input loading error');
            expect(mockWorker.postMessage).not.toHaveBeenCalled();
            expect(mockWorker.terminate).toHaveBeenCalled();
        });

        it('should reject with the worker-reported error message (not an undefined stack) when the challenge itself throws', async () => {
            // Arrange
            inputService.loadInput.mockReturnValue(of(['test input']));

            setTimeout(() => {
                if (mockWorker.onmessage) {
                    mockWorker.onmessage({
                        data: { error: 'Something went wrong inside the challenge' },
                    } as MessageEvent);
                }
            }, 10);

            // Act & Assert
            await expect(service.runChallenge(2024, 1)).rejects.toThrow('Something went wrong inside the challenge');
            expect(mockWorker.terminate).toHaveBeenCalled();
        });
    });
});
