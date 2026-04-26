import { TestBed } from '@angular/core/testing';
import { Settings } from './settings';
import { TEST_PROVIDERS } from '../../../test-providers';

describe('Settings', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Settings],
      providers: TEST_PROVIDERS
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(Settings);
    expect(fixture.componentInstance).toBeTruthy();
  });
});