import { Component } from '@angular/core';
import { MoviesService } from '../services/movies.service';
import { Movie } from '../models/movie';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';

import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MovieListItemComponent } from './movie-list-item/movie-list-item.component';

@Component({
  selector: 'app-movies',
  imports: [
    MatButtonModule,
    MatInputModule,
    MatPaginatorModule,
    ReactiveFormsModule,
    MovieListItemComponent,
  ],
  templateUrl: './movies.component.html',
  styleUrl: './movies.component.css',
})
export class MoviesComponent {
  movies: Movie[] = [];
  totalResults = 0;
  pageSize = 10;
  currentPage = 1;
  currentSearchTerm = '';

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
      this.currentSearchTerm = searchStr;
      this.currentPage = 1;
      await this.loadMovies();
    }
  }

  async loadMovies() {
    const response = await this.moviesService.searchMovies(this.currentSearchTerm, this.currentPage);
    if (response && response.Search) {
      this.movies = response.Search;
      this.totalResults = parseInt(response.totalResults, 10);
    } else {
      this.movies = [];
      this.totalResults = 0;
    }
  }

  async onPageChange(event: PageEvent) {
    this.currentPage = event.pageIndex + 1;
    await this.loadMovies();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
