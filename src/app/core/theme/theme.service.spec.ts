import { TestBed } from '@angular/core/testing';
import { ThemeService } from './theme.service';

describe('ThemeService', () => {
  let service: ThemeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ThemeService);
    localStorage.clear();
    document.body.classList.remove('dark-theme');
  });

  it('should toggle theme', () => {
    const initial = service.isDarkMode()();
    service.toggleTheme();
    expect(service.isDarkMode()()).toBe(!initial);
  });

  it('should persist theme in localStorage', () => {
    service.toggleTheme();
    const stored = localStorage.getItem('theme');
    expect(stored).toBeTruthy();
  });

  it('should apply dark-theme class to body', () => {
    if (!service.isDarkMode()()) service.toggleTheme();
    expect(document.body.classList.contains('dark-theme')).toBe(true);
  });
});