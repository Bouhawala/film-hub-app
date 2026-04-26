import { TestBed } from '@angular/core/testing';
import { TokenService } from './token.service';

describe('TokenService', () => {
  let service: TokenService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TokenService);
    localStorage.clear();
  });

  it('should set and get token', () => {
    service.setToken('test-token');
    expect(service.getToken()).toBe('test-token');
  });

  it('should return null when no token', () => {
    expect(service.getToken()).toBeNull();
  });

  it('should return true when token exists', () => {
    service.setToken('test-token');
    expect(service.hasToken()).toBe(true);
  });

  it('should return false when no token', () => {
    expect(service.hasToken()).toBe(false);
  });

  it('should clear token', () => {
    service.setToken('test-token');
    service.clearToken();
    expect(service.getToken()).toBeNull();
  });

  it('should return false for expired token', () => {
    const expiredPayload = btoa(JSON.stringify({ sub: 'user', exp: Math.floor(Date.now() / 1000) - 1000 }));
    service.setToken(`header.${expiredPayload}.signature`);
    expect(service.isTokenValid()).toBe(false);
  });

  it('should return true for valid token', () => {
    const validPayload = btoa(JSON.stringify({ sub: 'user', exp: Math.floor(Date.now() / 1000) + 1000 }));
    service.setToken(`header.${validPayload}.signature`);
    expect(service.isTokenValid()).toBe(true);
  });

  it('should return username from token', () => {
    const payload = btoa(JSON.stringify({ sub: 'testUser', exp: Math.floor(Date.now() / 1000) + 1000 }));
    service.setToken(`header.${payload}.signature`);
    expect(service.getUsername()).toBe('testUser');
  });
});