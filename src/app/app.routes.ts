import { Routes } from '@angular/router';
import { MoviesComponent } from './movies/movies.component';

export const routes: Routes = [
    { path: 'search', component: MoviesComponent },
    { path: '', redirectTo: 'search', pathMatch: 'full'},
];
