import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting, } from '@angular/common/http/testing';
import { ChallengeInfoService } from '../challenge-info.service';
import { provideHttpClient, withXhr } from '@angular/common/http';
import { ChallengeInfo } from '../../models/ChallengeInfo';
import { challengesByYear } from '../../helpers/challenge-definitions';

describe('ChallengeInfoService', () => {
    let service: ChallengeInfoService;
    let httpMock: HttpTestingController;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                ChallengeInfoService,
                provideHttpClient(withXhr()),
                provideHttpClientTesting(),
            ],
        });

        vi.spyOn(console, 'error').mockReturnValue(undefined);
        service = TestBed.inject(ChallengeInfoService);
        httpMock = TestBed.inject(HttpTestingController);
    });

    afterEach(() => {
        const requests = httpMock.match(() => true);
        expect(requests.length, 'There are outstanding HTTP requests!').toBe(0);
    });

    describe('getNumberOfDaysForYear', () => {
        it('should return the number of days actually defined for a real year', () => {
            // Arrange
            const [yearWithChallenges] = Object.keys(challengesByYear).map(Number);
            const expectedDays = Object.keys(challengesByYear[yearWithChallenges]).length;

            // Act
            const result = service.getNumberOfDaysForYear(yearWithChallenges);

            // Assert
            expect(result).toBe(expectedDays);
        });

        it('should return 0 if no challenges exist for the year', () => {
            // Act
            const result = service.getNumberOfDaysForYear(1900);

            // Assert
            expect(result).toBe(0);
        });
    });

    describe('getChallengeInfo', () => {
        it('should fetch challenge info from storage if available', () => {
            // Arrange
            service['challengeInfo'] = {
                2024: {
                    1: new ChallengeInfo('Challenge 1', 'Part 1', 'Part 2'),
                },
            };

            // Act
            service.getChallengeInfo(2024, 1).subscribe((data) => {
                // Assert
                expect(data).toEqual(new ChallengeInfo('Challenge 1', 'Part 1', 'Part 2'));
            });
        });

        it('should fetch challenge info from api if not in storage', () => {
            // Arrange
            const mockResponse = new ChallengeInfo('Challenge 1', 'Part 1', 'Part 2');

            // Act
            service.getChallengeInfo(2024, 1).subscribe((data) => {
                // Assert
                expect(data).toEqual(mockResponse);
            });

            const req = httpMock.expectOne('http://localhost:3000/scrape/2024/1');
            expect(req.request.method).toBe('GET');
            req.flush(mockResponse);
        });

        it('should return a fallback with an error message when fetching challenge info fails', () => {
            // Arrange
            let result: ChallengeInfo | undefined;

            // Act
            service.getChallengeInfo(2024, 1).subscribe((data) => (result = data));
            const req = httpMock.expectOne('http://localhost:3000/scrape/2024/1');
            req.flush('Error', { status: 500, statusText: 'Server Error' });

            // Assert
            expect(req.request.method).toBe('GET');
            expect(result).toEqual(new ChallengeInfo('No data found', '', '', "Couldn't load the puzzle description (HTTP 500)."));
        });

        it('should report an expired AoC session when the backend returns 401', () => {
            // Arrange
            let result: ChallengeInfo | undefined;

            // Act
            service.getChallengeInfo(2024, 1).subscribe((data) => (result = data));
            httpMock.expectOne('http://localhost:3000/scrape/2024/1')
                .flush('expired', { status: 401, statusText: 'Unauthorized' });

            // Assert
            expect(result?.error).toBe('Your AoC session has expired. Update SESSION_KEY in .env and restart the backend.');
        });

        it('should report an unreachable backend when the request never connects', () => {
            // Arrange
            let result: ChallengeInfo | undefined;

            // Act
            service.getChallengeInfo(2024, 1).subscribe((data) => (result = data));
            httpMock.expectOne('http://localhost:3000/scrape/2024/1').error(new ProgressEvent('error'), { status: 0 });

            // Assert
            expect(result?.error).toBe("Can't reach the backend on localhost:3000. Is it running?");
        });

        it('should not cache a description that has no part 2 yet', () => {
            // Arrange
            const partOneOnly = new ChallengeInfo('Challenge 1', 'Part 1', '');
            service.getChallengeInfo(2024, 1).subscribe();
            httpMock.expectOne('http://localhost:3000/scrape/2024/1').flush(partOneOnly);

            // Act
            service.getChallengeInfo(2024, 1).subscribe();

            // Assert
            httpMock.expectOne('http://localhost:3000/scrape/2024/1').flush(partOneOnly);
        });
    });

    describe('getKnownTitle', () => {
        it('should return the title already set on a challenge day, synchronously and with no HTTP call', () => {
            // Arrange
            const [yearWithChallenges] = Object.keys(challengesByYear).map(Number);
            const [dayWithChallenge] = Object.keys(challengesByYear[yearWithChallenges]).map(Number);
            const expectedTitle = challengesByYear[yearWithChallenges][dayWithChallenge].title;

            // Act
            const result = service.getKnownTitle(yearWithChallenges, dayWithChallenge);

            // Assert
            expect(result).toBe(expectedTitle);
            expect(result).toBeTruthy();
        });

        it('should return null for a year/day with no known challenge', () => {
            // Act
            const result = service.getKnownTitle(1900, 1);

            // Assert
            expect(result).toBeNull();
        });
    });
});
