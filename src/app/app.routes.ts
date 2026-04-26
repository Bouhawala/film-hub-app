import { Routes } from "@angular/router";
import { FilmDetails } from "./features/films/film-details/film-details";
import { FilmLibrary } from "./features/films/film-library/film-library";
import { Login } from "./features/auth/login/login";
import { Register } from "./features/auth/register/register";
import { Settings } from "./features/settings/settings";
import { authGuard } from "./core/guards/auth-guard";
import { guestGuard } from "./core/guards/guest.guard";

export const routes: Routes = [
  { path: '', redirectTo: 'films', pathMatch: 'full' },
  { path: 'films', component: FilmLibrary },
  { path: 'films/:id', component: FilmDetails, canActivate: [authGuard] },
  { path: 'login', component: Login, canActivate: [guestGuard] },
  { path: 'register', component: Register, canActivate: [guestGuard] },
  { path: 'settings', component: Settings, canActivate: [authGuard] },
  { path: '**', redirectTo: 'films' }
];