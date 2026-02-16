import { Component, signal } from '@angular/core';
import { MoviesService } from '../services/movies.service';
import { Movie } from '../models/movie';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';

import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MovieListItemComponent } from './movie-list-item/movie-list-item.component';

@Component({
  selector: 'app-movies',
  imports: [
    MatButtonModule,
    MatInputModule,
    MatPaginatorModule,
    MatProgressSpinnerModule,
    MatIconModule,
    MatCardModule,
    ReactiveFormsModule,
    MovieListItemComponent,
  ],
  templateUrl: './movies.component.html',
  styleUrl: './movies.component.css',
})
export class MoviesComponent {
  movies = signal<Movie[]>([]);
  totalResults = signal(0);
  pageSize = 10;
  currentPage = signal(1);
  currentSearchTerm = signal('');
  loading = signal(false);
  hasSearched = signal(false);

  searchMoviesForm = this.formBuilder.group({
    title: '',
  });

  constructor(
    private moviesService: MoviesService,
    private formBuilder: FormBuilder,
  ) {}

  async searchMovies() {
    const searchStr = this.searchMoviesForm.value.title;
    if (searchStr) {
      this.currentSearchTerm.set(searchStr);
      this.currentPage.set(1);
      this.hasSearched.set(true);
      await this.loadMovies();
    }
  }

  searchSuggestion(suggestion: string) {
    this.searchMoviesForm.patchValue({ title: suggestion });
    this.searchMovies();
  }

  async loadMovies() {
    this.loading.set(true);
    try {
      const response = await this.moviesService.searchMovies(this.currentSearchTerm(), this.currentPage());
      if (response && response.Search) {
        this.movies.set(response.Search);
        this.totalResults.set(parseInt(response.totalResults, 10));
      } else {
        this.movies.set([]);
        this.totalResults.set(0);
      }
    } finally {
      this.loading.set(false);
    }
  }

  async onPageChange(event: PageEvent) {
    this.currentPage.set(event.pageIndex + 1);
    await this.loadMovies();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
