import { Component, OnInit, signal, computed } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MoviesService } from '../services/movies.service';
import { MovieDetail } from '../models/movie-detail';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-movie-detail',
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatChipsModule,
    MatIconModule,
    MatProgressSpinnerModule,
  ],
  templateUrl: './movie-detail.component.html',
  styleUrl: './movie-detail.component.css',
})
export class MovieDetailComponent implements OnInit {
  movie = signal<MovieDetail | null>(null);
  loading = signal(true);

  genres = computed(() => {
    const movieData = this.movie();
    return movieData?.Genre.split(', ') || [];
  });

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private moviesService: MoviesService
  ) {}

  async ngOnInit() {
    const imdbID = this.route.snapshot.paramMap.get('id');
    if (imdbID) {
      try {
        const movieData = await this.moviesService.getMovieDetails(imdbID);
        this.movie.set(movieData);
      } catch (error) {
        console.error('Error loading movie details:', error);
      } finally {
        this.loading.set(false);
      }
    }
  }

  goBack() {
    this.router.navigate(['/search']);
  }
}
