import { TestBed } from '@angular/core/testing';
import { Footer } from './footer';
import { TEST_PROVIDERS } from '../../../../test-providers';

describe('Footer', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Footer],
      providers: TEST_PROVIDERS
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(Footer);
    expect(fixture.componentInstance).toBeTruthy();
  });
});