import { Component, computed, effect, inject, OnInit, signal } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { MatSliderModule } from '@angular/material/slider';
import { MatTooltipModule } from '@angular/material/tooltip';
import { FilmService } from '../film.service';
import { FavoriteService } from '../../../core/auth/favorite.service';
import { AuthService } from '../../../core/auth/auth.service';
import { ActivatedRoute, Router } from '@angular/router';
import { FilmSummary } from '../models/film-summary';
import { DecimalPipe } from '@angular/common';
import { MatDatepicker, MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { MatMomentDateModule } from '@angular/material-moment-adapter';

@Component({
  selector: 'app-film-library',
  imports: [
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatInputModule,
    MatFormFieldModule,
    MatSelectModule,
    MatSliderModule,
    MatProgressSpinnerModule,
    MatTooltipModule,
    ReactiveFormsModule,
    TranslateModule,
    FormsModule,
    DecimalPipe
  ],
  templateUrl: './film-library.html',
  styleUrl: './film-library.scss'
})
export class FilmLibrary implements OnInit {

  private readonly favoritesService = inject(FavoriteService);
  private readonly filmsService = inject(FilmService);
  private readonly translate = inject(TranslateService);
  private readonly authService = inject(AuthService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  protected readonly films = signal<FilmSummary[]>([]);
  protected readonly filteredFilms = signal<FilmSummary[]>([]);
  protected readonly isLoading = signal(false);
  protected readonly errorMessage = signal('');
  protected readonly searchQuery = signal('');
  protected readonly showFavoritesOnly = signal(false);
  protected readonly isAuthenticated = computed(() => this.authService.isAuthenticated());
  protected readonly minVoteAverage = signal<number>(0);
  protected readonly releaseYear = signal<number>(0);
  protected readonly sortByVote = signal(true);
  protected readonly voteSortAsc = signal(false);
  protected readonly sortByDate = signal(false);
  protected readonly dateSortAsc = signal(false);

  protected readonly availableYears = computed(() => {
    const currentYear = new Date().getFullYear();
    const years = [];
    for (let y = currentYear; y >= currentYear - 10; y--) {
      years.push(y);
    }
    return years;
  });

  constructor() {
    effect(() => {
      if (!this.authService.isAuthenticated()) {
        this.showFavoritesOnly.set(false);
        this.applyFilters();
      }
    });

    this.route.queryParams.subscribe(params => {
      if (params['favorites'] === 'true') {
        this.showFavoritesOnly.set(true);
        this.applyFilters();
      }
    });
  }

  ngOnInit(): void {
    this.loadFilms();
  }

  private loadFilms(): void {
    this.isLoading.set(true);
    this.filmsService.getAllFilms().subscribe({
      next: (films) => {
        this.films.set(films);
        this.applyFilters();
        this.isLoading.set(false);
      },
      error: (err) => {
        this.errorMessage.set(err.error?.message ?? this.translate.instant('FILMS.FAILED_TO_LOAD'));
        this.isLoading.set(false);
      }
    });
  }

  protected toggleVoteSort(): void {
    if (this.sortByVote()) {
      this.voteSortAsc.update(v => !v);
    } else {
      this.sortByVote.set(true);
      this.sortByDate.set(false);
    }
    this.applyFilters();
  }

  protected toggleDateSort(): void {
    if (this.sortByDate()) {
      this.dateSortAsc.update(v => !v);
    } else {
      this.sortByDate.set(true);
      this.sortByVote.set(false);
    }
    this.applyFilters();
  }

  protected applyFilters(): void {
    let result = this.films();

    if (this.searchQuery()) {
      result = result.filter(f =>
        f.title.toLowerCase().includes(this.searchQuery().toLowerCase())
      );
    }

    if (this.minVoteAverage() > 0) {
      result = result.filter(f => Number(f.vote_average) >= this.minVoteAverage());
    }

    if (this.releaseYear() > 0) {
      result = result.filter(f => f.release_date.startsWith(this.releaseYear().toString()));
    }

    if (this.showFavoritesOnly()) {
      result = result.filter(f => this.favoritesService.isFavorite(f.id));
    }

    if (this.sortByVote()) {
      result = [...result].sort((a, b) =>
        this.voteSortAsc()
          ? a.vote_average - b.vote_average
          : b.vote_average - a.vote_average
      );
    } else if (this.sortByDate()) {
      result = [...result].sort((a, b) =>
        this.dateSortAsc()
          ? a.release_date.localeCompare(b.release_date)
          : b.release_date.localeCompare(a.release_date)
      );
    }

    this.filteredFilms.set(result);
  }

  protected toggleFavorite(film: FilmSummary, event: Event): void {
    event.stopPropagation();
    if (!this.isAuthenticated()) return;
    this.favoritesService.toggleFavorite(film.id);
  }

  protected isFavorite(id: number): boolean {
    return this.favoritesService.getFavorites()().includes(id);
  }

  protected navigateToDetails(id: number): void {
    if (!this.isAuthenticated()) {
      this.router.navigate(['/login']);
      return;
    }
    this.router.navigate(['/films', id]);
  }

  protected onVoteChange(value: number): void {
    this.minVoteAverage.set(value);
    this.applyFilters();
  }

  protected onFavoritesClick(): void {
    if (!this.isAuthenticated()) return;
    this.showFavoritesOnly.set(true);
    this.applyFilters();
  }
}