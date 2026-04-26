import { TestBed } from '@angular/core/testing';
import { FilmDetails } from './film-details';
import { TEST_PROVIDERS } from '../../../../test-providers';

describe('FilmDetails', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FilmDetails],
      providers: TEST_PROVIDERS
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(FilmDetails);
    expect(fixture.componentInstance).toBeTruthy();
  });
});