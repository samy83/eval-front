import { Component, Input } from '@angular/core';
import { Movie } from '../../models/movie';
import { MatGridListModule } from '@angular/material/grid-list';
import { Router } from '@angular/router';

@Component({
  selector: 'movie-list-item',
  imports: [MatGridListModule],
  templateUrl: './movie-list-item.component.html',
  styleUrl: './movie-list-item.component.css',
})
export class MovieListItemComponent {
  @Input()
  movie!: Movie;

  constructor(private router: Router) {}

  onMovieClick() {
    this.router.navigate(['/movie', this.movie.imdbID]);
  }
}
