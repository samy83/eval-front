import { Injectable } from '@angular/core';
import { Movie } from '../models/movie';
import { MovieDetail } from '../models/movie-detail';
import { MoviesResponse } from '../models/movies-response';

@Injectable({
  providedIn: 'root',
})
export class MoviesService {
  constructor() {}

  searchMovies = async (searchStr: string, page: number = 1): Promise<MoviesResponse> => {
    return await fetch(`http://www.omdbapi.com/?apikey=80953e3&s=${searchStr}&page=${page}`)
      .then((response) => response.json());
  };

  getMovieDetails = async (imdbID: string): Promise<MovieDetail> => {
    return await fetch('http://www.omdbapi.com/?apikey=80953e3&i=' + imdbID)
      .then((response) => response.json());
  };
}
