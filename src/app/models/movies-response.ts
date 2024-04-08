import { Movie } from "./movie";

export interface MoviesResponse {
    Search: Movie[];
    totalResults: string;
}