import { Component, signal } from '@angular/core';
import { MoviesService } from '../services/movies.service';
import { Movie } from '../models/movie';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MovieListItemComponent } from './movie-list-item/movie-list-item.component';

@Component({
  selector: 'app-movies',
  imports: [
    MatButtonModule,
    MatInputModule,
    MatPaginatorModule,
    MatProgressSpinnerModule,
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
      await this.loadMovies();
    }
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
