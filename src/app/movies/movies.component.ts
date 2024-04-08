import { Component } from '@angular/core';
import { MoviesService } from '../services/movies.service';
import { Movie } from '../models/movie';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input'; 
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MovieListItemComponent } from './movie-list-item/movie-list-item.component';

@Component({
  selector: 'app-movies',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatInputModule, ReactiveFormsModule, MovieListItemComponent],
  templateUrl: './movies.component.html',
  styleUrl: './movies.component.css'
})
export class MoviesComponent {

  movies: Movie[] = [];

  searchMoviesForm = this.formBuilder.group({
    title: ''
  });

  constructor(private moviesService: MoviesService, private formBuilder: FormBuilder) { }

  async searchMovies() {
    let searchStr = this.searchMoviesForm.value.title;
    if(searchStr) {
      this.movies = await this.moviesService.searchMovies(searchStr);
    }
  }
}
