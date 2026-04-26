import { TestBed } from '@angular/core/testing';
import { Register } from './register';
import { TEST_PROVIDERS } from '../../../../test-providers';

describe('Register', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Register],
      providers: TEST_PROVIDERS
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(Register);
    expect(fixture.componentInstance).toBeTruthy();
  });
});