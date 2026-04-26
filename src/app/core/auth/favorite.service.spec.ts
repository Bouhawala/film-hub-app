import { TestBed } from '@angular/core/testing';
import { FavoriteService } from './favorite.service';
import { TokenService } from './token.service';

describe('FavoriteService', () => {
  let service: FavoriteService;
  let tokenService: TokenService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FavoriteService);
    tokenService = TestBed.inject(TokenService);
    localStorage.clear();
  });

  it('should return empty favorites when not authenticated', () => {
    expect(service.getFavorites()()).toEqual([]);
  });

  it('should toggle favorite', () => {
    const validPayload = btoa(JSON.stringify({ sub: 'user', exp: Math.floor(Date.now() / 1000) + 1000 }));
    tokenService.setToken(`header.${validPayload}.signature`);

    service.toggleFavorite(1);
    expect(service.isFavorite(1)).toBe(true);

    service.toggleFavorite(1);
    expect(service.isFavorite(1)).toBe(false);
  });

  it('should clear favorites', () => {
    const validPayload = btoa(JSON.stringify({ sub: 'user', exp: Math.floor(Date.now() / 1000) + 1000 }));
    tokenService.setToken(`header.${validPayload}.signature`);

    service.toggleFavorite(1);
    service.clearFavorites();
    expect(service.getFavorites()()).toEqual([]);
  });
});