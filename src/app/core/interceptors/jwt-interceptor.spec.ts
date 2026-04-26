import { TestBed } from '@angular/core/testing';
import { HttpRequest, HttpHandlerFn } from '@angular/common/http';
import { jwtInterceptor } from './jwt-interceptor';
import { TokenService } from '../auth/token.service';
import { AuthService } from '../auth/auth.service';
import { of } from 'rxjs';
import { vi } from 'vitest';

describe('jwtInterceptor', () => {
  let tokenService: TokenService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        { provide: AuthService, useValue: { clearExpiredSession: vi.fn() } }
      ]
    });
    tokenService = TestBed.inject(TokenService);
    localStorage.clear();
  });

  it('should add Authorization header when token is valid', () => {
    const validPayload = btoa(JSON.stringify({ sub: 'user', exp: Math.floor(Date.now() / 1000) + 1000 }));
    tokenService.setToken(`header.${validPayload}.signature`);

    const req = new HttpRequest('GET', '/films');
    let capturedReq: HttpRequest<any> | undefined;

    const next: HttpHandlerFn = (r) => {
      capturedReq = r as HttpRequest<any>;
      return of({} as any);
    };

    TestBed.runInInjectionContext(() => jwtInterceptor(req, next));

    expect(capturedReq?.headers.get('Authorization')).toContain('Bearer');
  });

  it('should not add Authorization header when token is invalid', () => {
    const req = new HttpRequest('GET', '/films');
    let capturedReq: HttpRequest<any> | undefined;

    const next: HttpHandlerFn = (r) => {
      capturedReq = r as HttpRequest<any>;
      return of({} as any);
    };

    TestBed.runInInjectionContext(() => jwtInterceptor(req, next));

    expect(capturedReq?.headers.get('Authorization')).toBeNull();
  });
});