import { inject, Injectable, signal, Signal } from '@angular/core';
import { TokenService } from './token.service';

@Injectable({
  providedIn: 'root'
})
export class FavoriteService {

  private readonly FAVORITES_KEY = 'favorites';
  private readonly tokenService = inject(TokenService);
  private readonly favorites = signal<number[]>(this.loadFavorites());

  private loadFavorites(): number[] {
    if (!this.tokenService.hasToken()) return [];
    const stored = localStorage.getItem(this.FAVORITES_KEY);
    return stored ? JSON.parse(stored) : [];
  }

  getFavorites(): Signal<number[]> {
    return this.favorites.asReadonly();
  }

  isFavorite(id: number): boolean {
    return this.favorites().includes(id);
  }

  toggleFavorite(id: number): void {
    const current = this.favorites();
    const updated = current.includes(id)
      ? current.filter(f => f !== id)
      : [...current, id];

    this.favorites.set(updated);
    localStorage.setItem(this.FAVORITES_KEY, JSON.stringify(updated));
  }

  clearFavorites(): void {
    this.favorites.set([]);
    localStorage.removeItem(this.FAVORITES_KEY);
  }
}