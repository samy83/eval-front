import { Component, Input } from '@angular/core';
import { Movie } from '../../models/movie';
import { MatGridListModule } from '@angular/material/grid-list';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'movie-list-item',
  standalone: true,
  imports: [CommonModule, MatGridListModule],
  templateUrl: './movie-list-item.component.html',
  styleUrl: './movie-list-item.component.css'
})
export class MovieListItemComponent {

    @Input()
    movie!: Movie;
 
    constructor() {}
}
