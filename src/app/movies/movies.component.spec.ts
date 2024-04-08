import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MoviesComponent } from './movies.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

describe('MoviesComponent', () => {
  let component: MoviesComponent;
  let fixture: ComponentFixture<MoviesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MoviesComponent],
      providers: [BrowserAnimationsModule]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MoviesComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should search movies', async () => {
    component.searchMoviesForm.value.title = 'Star';
    await component.searchMovies();
    expect(component.movies.length).toBeGreaterThan(0);
  });
});
