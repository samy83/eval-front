import { Injectable } from '@angular/core';
import { Movie } from '../models/movie';

@Injectable({
  providedIn: 'root',
})
export class MoviesService {
  constructor() {}

  searchMovies = async (searchStr: string): Promise<Movie[]> => {
    return await fetch('http://www.omdbapi.com/?apikey=80953e3&s=' + searchStr)
      .then((response) => response.json())
      .then((moviesResponse) => moviesResponse.Search);
  };
}
