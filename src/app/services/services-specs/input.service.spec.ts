import { TestBed } from '@angular/core/testing';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { InputService } from '../input.service';
import { provideHttpClient, withXhr } from '@angular/common/http';

describe('InputService', () => {
  let service: InputService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        InputService,
        provideHttpClient(withXhr()),
        provideHttpClientTesting()
      ]
    });

    service = TestBed.inject(InputService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  describe('loadInput', () => {
    it.each([
      { description: 'should load input from http call and split into trimmed lines', mockText: 'line1\nline2\nline3', mockResponse: ['line1', 'line2', 'line3'] },
      { description: 'should handle empty file and return empty array', mockText: '', mockResponse: [''] },
      { description: 'should handle file with empty lines and return them', mockText: 'line1\n\nline2\n\n\nline3', mockResponse: ['line1', '', 'line2', '', '', 'line3'] },
    ])('$description', ({ mockText, mockResponse }) => {
      // Arrange
      const year = 2023;
      const day = 5;

      // Act
      service.loadInput(year, day).subscribe(data => {
        // Assert
        expect(data).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`http://localhost:3000/challenge/2023/5`);
      expect(req.request.method).toBe('GET');
      req.flush(mockText);
    });
  });

  describe('loadAllInputs', () => {
    it('should load a batch of inputs and split each into trimmed lines', () => {
      // Arrange
      const year = 2023;
      const days = [1, 2, 3];

      // Act
      service.loadAllInputs(year, days).subscribe((data) => {
        // Assert
        expect(data).toEqual({
          1: ['line1', 'line2'],
          2: [''],
          3: null,
        });
      });

      const req = httpMock.expectOne(`http://localhost:3000/challenge/2023/batch?days=1,2,3`);
      expect(req.request.method).toBe('GET');
      req.flush({ 1: 'line1\nline2', 2: '', 3: null });
    });
  });
});
