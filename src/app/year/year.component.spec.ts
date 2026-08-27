import type { MockedObject } from "vitest";
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { YearComponent, DailyResult } from './year.component';
import { RunnerService } from '../services/runner.service';
import { ChallengeInfoService } from '../services/challenge-info.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject } from 'rxjs';
import { RunnerResults } from '../models/RunnerResults';
import { MatProgressBarModule } from '@angular/material/progress-bar';

describe('YearComponent', () => {
    let component: YearComponent;
    let fixture: ComponentFixture<YearComponent>;
    let mockRunnerService: MockedObject<RunnerService>;
    let mockChallengeInfoService: MockedObject<ChallengeInfoService>;
    let mockParams: Subject<{
        year: number;
    }>;
    let mockRouter: MockedObject<Router>;

    function flushPromises() {
        return new Promise((resolve) => setTimeout(resolve, 0));
    }

    function latestVm() {
        let vm!: {
            year: number;
            noDays: number;
            phase: 'fetching-inputs' | 'running';
            dailyResults: DailyResult[];
            completionPercentage: number;
        };
        component.vm$.subscribe((v) => (vm = v));
        return vm;
    }

    beforeEach(async () => {
        // Arrange
        mockRunnerService = {
            runAllChallenges: vi.fn().mockName("RunnerService.runAllChallenges")
        } as unknown as MockedObject<RunnerService>;
        mockChallengeInfoService = {
            getKnownTitle: vi.fn().mockName("ChallengeInfoService.getKnownTitle"),
            getNumberOfDaysForYear: vi.fn().mockName("ChallengeInfoService.getNumberOfDaysForYear")
        } as unknown as MockedObject<ChallengeInfoService>;
        mockRouter = {
            navigate: vi.fn().mockName("Router.navigate")
        } as unknown as MockedObject<Router>;
        mockParams = new Subject<{
            year: number;
        }>();

        await TestBed.configureTestingModule({
            imports: [MatProgressBarModule, YearComponent],
            providers: [
                { provide: RunnerService, useValue: mockRunnerService },
                { provide: ChallengeInfoService, useValue: mockChallengeInfoService },
                { provide: ActivatedRoute, useValue: { params: mockParams } },
                { provide: Router, useValue: mockRouter },
            ]
        }).compileComponents();

        fixture = TestBed.createComponent(YearComponent);
        component = fixture.componentInstance;
    });

    it('should create the component', () => {
        // Assert
        expect(component).toBeTruthy();
    });

    describe('ngOnInit', () => {
        it('should set the year and day count from route parameters', async () => {
            // Arrange
            const mockSubject = new Subject<RunnerResults>();
            mockRunnerService.runAllChallenges.mockResolvedValue(mockSubject);
            mockChallengeInfoService.getKnownTitle.mockReturnValue(null);
            mockChallengeInfoService.getNumberOfDaysForYear.mockReturnValue(25);

            // Act
            fixture.detectChanges();
            mockParams.next({ year: 2023 });
            await flushPromises();

            // Assert
            expect(latestVm().year).toBe(2023);
            expect(latestVm().noDays).toBe(25);
            expect(mockRunnerService.runAllChallenges).toHaveBeenCalledWith(2023);
        });

        it('should start in the fetching-inputs phase before runAllChallenges resolves, then move to running', async () => {
            // Arrange
            let resolveRunAllChallenges!: (subject: Subject<RunnerResults>) => void;
            mockRunnerService.runAllChallenges.mockReturnValue(
                new Promise((resolve) => { resolveRunAllChallenges = resolve; })
            );
            mockChallengeInfoService.getKnownTitle.mockReturnValue(null);
            mockChallengeInfoService.getNumberOfDaysForYear.mockReturnValue(25);

            // Act
            fixture.detectChanges();
            mockParams.next({ year: 2023 });
            await flushPromises();

            // Assert: still waiting on runAllChallenges to resolve
            expect(latestVm().phase).toBe('fetching-inputs');

            // Act: inputs have now been fetched
            resolveRunAllChallenges(new Subject<RunnerResults>());
            await flushPromises();

            // Assert
            expect(latestVm().phase).toBe('running');
        });

        it('should insert incoming results in day order regardless of arrival order', async () => {
            // Arrange
            const mockSubject = new Subject<RunnerResults>();
            mockRunnerService.runAllChallenges.mockResolvedValue(mockSubject);
            mockChallengeInfoService.getKnownTitle.mockImplementation((_year, day) => `Challenge Day ${day}`);
            mockChallengeInfoService.getNumberOfDaysForYear.mockReturnValue(25);

            fixture.detectChanges();
            mockParams.next({ year: 2023 });
            await flushPromises();

            // Act
            mockSubject.next({ day: 3, part1: 'Result 3A', part2: 'Result 3B', timePart1: 0, timePart2: 0 });
            await flushPromises();
            mockSubject.next({ day: 1, part1: 'Result 1A', part2: 'Result 1B', timePart1: 0, timePart2: 0 });
            await flushPromises();
            mockSubject.next({ day: 2, part1: 'Result 2A', part2: 'Result 2B', timePart1: 0, timePart2: 0 });
            await flushPromises();

            // Assert
            expect(latestVm().dailyResults.map((r) => r.day)).toEqual([1, 2, 3]);
            expect(latestVm().completionPercentage).toBe((3 / 25) * 100);
        });

        it('should stop reflecting a previous year once navigation switches to a new one', async () => {
            // Arrange
            const subjectFor2023 = new Subject<RunnerResults>();
            const subjectFor2024 = new Subject<RunnerResults>();
            mockRunnerService.runAllChallenges.mockImplementation((year: number) => Promise.resolve(year === 2023 ? subjectFor2023 : subjectFor2024));
            mockChallengeInfoService.getKnownTitle.mockImplementation((_year, day) => `Challenge Day ${day}`);
            mockChallengeInfoService.getNumberOfDaysForYear.mockReturnValue(25);

            // Act
            fixture.detectChanges();
            mockParams.next({ year: 2023 });
            await flushPromises();

            mockParams.next({ year: 2024 });
            await flushPromises();

            subjectFor2023.next({ day: 1, part1: 'Stale 1A', part2: 'Stale 1B', timePart1: 0, timePart2: 0 });
            await flushPromises();

            subjectFor2024.next({ day: 5, part1: '2024 Result A', part2: '2024 Result B', timePart1: 0, timePart2: 0 });
            await flushPromises();

            // Assert
            expect(latestVm().year).toBe(2024);
            expect(latestVm().dailyResults).toEqual([
                { day: 5, part1: '2024 Result A', part2: '2024 Result B', timePart1: 0, timePart2: 0, title: 'Challenge Day 5' },
            ]);
        });

        it('should stop updating vm$ after the component is destroyed', async () => {
            // Arrange
            const mockSubject = new Subject<RunnerResults>();
            mockRunnerService.runAllChallenges.mockResolvedValue(mockSubject);
            mockChallengeInfoService.getKnownTitle.mockImplementation((_year, day) => `Challenge Day ${day}`);
            mockChallengeInfoService.getNumberOfDaysForYear.mockReturnValue(25);

            fixture.detectChanges();
            mockParams.next({ year: 2023 });
            await flushPromises();

            const vmBeforeDestroy = latestVm();

            // Act
            fixture.destroy();

            mockSubject.next({ day: 1, part1: 'Late 1A', part2: 'Late 1B', timePart1: 0, timePart2: 0 });
            await flushPromises();

            // Assert
            expect(latestVm()).toEqual(vmBeforeDestroy);
        });
    });

    describe('goBack', () => {
        it('should navigate to the root on goBack', () => {
            // Act
            component.goBack();

            // Assert
            expect(mockRouter.navigate).toHaveBeenCalledWith(['/']);
        });
    });
});
