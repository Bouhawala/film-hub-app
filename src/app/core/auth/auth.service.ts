import { HttpClient } from "@angular/common/http";
import { inject, Injectable, signal } from "@angular/core";
import { Router } from "@angular/router";
import { map, Observable, tap } from "rxjs";
import { TokenService } from "./token.service";
import { environment } from "../../../environments/environment.development";
import { FavoriteService } from "./favorite.service";

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly apiUrl = `${environment.apiUrl}/auth`;
  private readonly http = inject(HttpClient);
  private readonly tokenService = inject(TokenService);
  private readonly favoriteService = inject(FavoriteService);
  private readonly router = inject(Router);

  private readonly _isAuthenticated = signal(this.tokenService.isTokenValid());

  isAuthenticated(): boolean {
    return this._isAuthenticated();
  }

  login(username: string, password: string): Observable<void> {
    return this.http.post<{ token: string }>(`${this.apiUrl}/login`, { username, password })
      .pipe(
        tap(response => {
          this.tokenService.setToken(response.token);
          this._isAuthenticated.set(true);
          this.router.navigate(['/films']);
        }),
        map(() => void 0)
      );
  }

  register(username: string, password: string, email?: string): Observable<void> {
    return this.http.post<{ token: string }>(`${this.apiUrl}/register`, { username, password, email })
      .pipe(
        tap(response => {
          this.tokenService.setToken(response.token);
          this._isAuthenticated.set(true);
          this.router.navigate(['/films']);
        }),
        map(() => void 0)
      );
  }

  updateUser(email: string, newPassword: string): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/account`, { email, newPassword });
  }

  clearExpiredSession(): void {
    this.tokenService.clearToken();
    this.favoriteService.clearFavorites();
    this._isAuthenticated.set(false);
  }

  logout(): void {
    this.tokenService.clearToken();
    this.favoriteService.clearFavorites();
    this._isAuthenticated.set(false);
    this.router.navigate(['/films']);
  }
}