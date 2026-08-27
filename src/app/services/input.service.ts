import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class InputService {
  private http = inject(HttpClient);


  loadInput(year: number, day: number): Observable<string[]> {
    return this.http.get<string>(`http://localhost:3000/challenge/${year}/${day}`).pipe(
      map((text: string) => text.trimEnd().split('\n'))
    );
  }

  loadAllInputs(year: number, days: number[]): Observable<Record<number, string[] | null>> {
    return this.http
      .get<Record<number, string | null>>(`http://localhost:3000/challenge/${year}/batch?days=${days.join(',')}`)
      .pipe(
        map((byDay) => Object.fromEntries(
          Object.entries(byDay).map(([day, text]) => [day, text != null ? text.trimEnd().split('\n') : null])
        ))
      );
  }
}
