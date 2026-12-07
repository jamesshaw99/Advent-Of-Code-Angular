import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { catchError, Observable, of, tap } from 'rxjs';
import { ChallengeInfo } from '../models/ChallengeInfo';
import { challengesByYear } from '../helpers/challenge-definitions';

@Injectable({
  providedIn: 'root'
})
export class ChallengeInfoService {
  private http = inject(HttpClient);

  private challengeInfo: Record<number, Record<number, ChallengeInfo>> = {};

  getNumberOfDaysForYear(year: number): number {
    return Object.keys(challengesByYear[year] ?? {}).length;
  }

  getChallengeInfo(year: number, day: number): Observable<ChallengeInfo> {
    const cached = this.challengeInfo[year]?.[day];
    if (cached) {
      return of(cached);
    }
    return this.fetchAndCache(year, day).pipe(
      catchError((error: HttpErrorResponse) => {
        console.error(error);
        return of(new ChallengeInfo('No data found', '', '', this.describeError(error)));
      })
    );
  }

  describeError(error: HttpErrorResponse): string {
    if (error.status === 401) {
      return 'Your AoC session has expired. Update SESSION_KEY in .env and restart the backend.';
    }
    if (error.status === 0) {
      return "Can't reach the backend on localhost:3000. Is it running?";
    }
    return `Couldn't load the puzzle description (HTTP ${error.status}).`;
  }

  getKnownTitle(year: number, day: number): string | null {
    return challengesByYear[year]?.[day]?.title || null;
  }

  private fetchAndCache(year: number, day: number): Observable<ChallengeInfo> {
    return this.http
      .get<ChallengeInfo>(`http://localhost:3000/scrape/${year}/${day}`)
      .pipe(
        tap((data) => {
          if (!data.part2Description) {
            return;
          }
          if (!this.challengeInfo[year]) {
            this.challengeInfo[year] = {};
          }
          this.challengeInfo[year][day] = data;
        })
      );
  }
}
