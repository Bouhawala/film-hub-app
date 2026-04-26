import { TestBed } from '@angular/core/testing';
import { Login } from './login';
import { TEST_PROVIDERS } from '../../../../test-providers';

describe('Login', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Login],
      providers: TEST_PROVIDERS
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(Login);
    expect(fixture.componentInstance).toBeTruthy();
  });
});