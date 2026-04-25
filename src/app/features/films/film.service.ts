import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { FilmDetails } from "./models/film-details";
import { FilmSummary } from "./models/film-summary";
import { environment } from "../../../environments/environment.development";

@Injectable({
  providedIn: 'root'
})
export class FilmService {

  private readonly apiUrl = `${environment.apiUrl}/films`;
  private readonly http = inject(HttpClient);

  getAllFilms(): Observable<FilmSummary[]> {
    return this.http.get<FilmSummary[]>(this.apiUrl);
  }

  getFilmById(id: number): Observable<FilmDetails> {
    return this.http.get<FilmDetails>(`${this.apiUrl}/${id}`);
  }
}