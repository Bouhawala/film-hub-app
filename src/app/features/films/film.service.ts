import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { FilmDetail } from "./models/film-detail";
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

  getFilmById(id: number): Observable<FilmDetail> {
    return this.http.get<FilmDetail>(`${this.apiUrl}/${id}`);
  }
}