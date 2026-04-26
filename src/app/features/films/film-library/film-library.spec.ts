import { TestBed } from '@angular/core/testing';
import { FilmLibrary } from './film-library';
import { TEST_PROVIDERS } from '../../../../test-providers';

describe('FilmLibrary', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FilmLibrary],
      providers: TEST_PROVIDERS
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(FilmLibrary);
    expect(fixture.componentInstance).toBeTruthy();
  });
});