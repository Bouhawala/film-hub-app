import { TestBed } from '@angular/core/testing';
import { Topbar } from './topbar';
import { TEST_PROVIDERS } from '../../../../test-providers';

describe('Topbar', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Topbar],
      providers: TEST_PROVIDERS
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(Topbar);
    expect(fixture.componentInstance).toBeTruthy();
  });
});