import { Component, Input } from '@angular/core';
import { Movie } from '../../models/movie';
import { MatGridListModule } from '@angular/material/grid-list';

@Component({
  selector: 'movie-list-item',
  imports: [MatGridListModule],
  templateUrl: './movie-list-item.component.html',
  styleUrl: './movie-list-item.component.css',
})
export class MovieListItemComponent {
  @Input()
  movie!: Movie;

  constructor() {}
}
