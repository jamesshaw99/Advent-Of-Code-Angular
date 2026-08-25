import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { provideRouter, RouterModule } from '@angular/router';
import { By } from '@angular/platform-browser';
import { RunnerService } from './services/runner.service';

class MockRunnerService {
  getYears() {
    return [{year: 2023, days: 5, stars: 10}, {year: 2024, days: 10, stars: 20}];
  }
}

function mockMatchMedia(prefersDark: boolean) {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: prefersDark,
    media: query,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  })) as unknown as typeof window.matchMedia;
}

describe('AppComponent', () => {
  let component: AppComponent;
  let fixture: ComponentFixture<AppComponent>;

  beforeEach(async () => {
    // Arrange
    localStorage.clear();
    mockMatchMedia(false);

    await TestBed.configureTestingModule({
    imports: [RouterModule.forRoot([]), AppComponent],
    providers: [
        provideRouter([]),
        { provide: RunnerService, useClass: MockRunnerService },
    ],
}).compileComponents();

    fixture = TestBed.createComponent(AppComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
  });

  it('should create the component', () => {
    // Assert
    expect(component).toBeTruthy();
  });

  it(`should have title 'advent-of-code'`, () => {
    // Assert
    expect(component.title).toEqual('advent-of-code');
  });

  describe('html', () => {
    it('should render the navbar with correct brand title', () => {
      // Act
      const compiled = fixture.nativeElement as HTMLElement;
      const navbarBrand = compiled.querySelector('.navbar-brand');

      // Assert
      expect(navbarBrand?.textContent).toContain('Advent of Code');
    });

    it('should dynamically generate navigation links based on years', () => {
      // Act
      const links = fixture.debugElement.queryAll(By.css('.nav-link'));

      // Assert
      expect(links.length).toBe(2);

      const linkTexts = links.map((link) =>
        link.nativeElement.textContent.replace(/\s+/g, ' ').trim()
      );
      expect(linkTexts[0]).toContain('2023');
      expect(linkTexts[0]).toContain('10');
      expect(linkTexts[1]).toContain('2024');
      expect(linkTexts[1]).toContain('20');

      const linkHrefs = links.map((link) =>
        link.nativeElement.getAttribute('href')
      );
      expect(linkHrefs).toEqual(['/year/2023', '/year/2024']);
    });
  });

  describe('toggleNav', () => {
    it('should flip isNavOpen each time it is called', () => {
      // Assert
      expect(component.isNavOpen).toBe(false);

      // Act
      component.toggleNav();

      // Assert
      expect(component.isNavOpen).toBe(true);

      // Act
      component.toggleNav();

      // Assert
      expect(component.isNavOpen).toBe(false);
    });

    it('should apply the "show" class to the nav-collapse element when the toggler is clicked', () => {
      // Arrange
      const compiled = fixture.nativeElement as HTMLElement;
      const toggler = compiled.querySelector('.navbar-toggler') as HTMLButtonElement;
      const collapse = () => compiled.querySelector('.navbar-collapse');

      // Assert
      expect(collapse()?.classList.contains('show')).toBe(false);

      // Act
      toggler.click();
      fixture.detectChanges();

      // Assert
      expect(collapse()?.classList.contains('show')).toBe(true);
    });
  });

  describe('theme', () => {
    it('should default to light when the OS has no dark preference and nothing is stored', () => {
      // Assert
      expect(component.isDarkMode).toBe(false);
      expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    });

    it('should default to dark when the OS prefers dark and nothing is stored', () => {
      // Arrange
      mockMatchMedia(true);

      // Act
      const freshFixture = TestBed.createComponent(AppComponent);
      freshFixture.detectChanges();

      // Assert
      expect(freshFixture.componentInstance.isDarkMode).toBe(true);
      expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    });

    it('should prefer a stored theme over the OS preference', () => {
      // Arrange
      localStorage.setItem('aoc-theme', 'light');
      mockMatchMedia(true);

      // Act
      const freshFixture = TestBed.createComponent(AppComponent);
      freshFixture.detectChanges();

      // Assert
      expect(freshFixture.componentInstance.isDarkMode).toBe(false);
      expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    });

    it('should flip isDarkMode, update the DOM attribute, and persist the choice when toggled', () => {
      // Act
      component.toggleTheme();

      // Assert
      expect(component.isDarkMode).toBe(true);
      expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
      expect(localStorage.getItem('aoc-theme')).toBe('dark');

      // Act
      component.toggleTheme();

      // Assert
      expect(component.isDarkMode).toBe(false);
      expect(document.documentElement.getAttribute('data-theme')).toBe('light');
      expect(localStorage.getItem('aoc-theme')).toBe('light');
    });

    it('should update the toggle button icon when clicked', () => {
      // Arrange
      const compiled = fixture.nativeElement as HTMLElement;
      const toggleButton = compiled.querySelector('.theme-toggle') as HTMLButtonElement;

      // Assert
      expect(toggleButton.textContent?.trim()).toBe('☀');

      // Act
      toggleButton.click();
      fixture.detectChanges();

      // Assert
      expect(toggleButton.textContent?.trim()).toBe('☾');
    });
  });
});
