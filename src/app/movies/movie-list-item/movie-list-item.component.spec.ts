import { ComponentFixture, TestBed } from "@angular/core/testing";
import { MovieListItemComponent } from "./movie-list-item.component";

describe("MovieListItemComponent", () => {
  let component: MovieListItemComponent;
  let fixture: ComponentFixture<MovieListItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MovieListItemComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(MovieListItemComponent);
    component = fixture.componentInstance;
    component.movie = {
      Title: "Top Gun",
      Year: "1986",
      imdbID: "tt0092099",
      Type: "movie",
      Poster:
        "https://m.media-amazon.com/images/M/MV5BZjQxYTA3ODItNzgxMy00N2Y2LWJlZGMtMTRlM2JkZjI1ZDhhXkEyXkFqcGdeQXVyNDk3NzU2MTQ@._V1_SX300.jpg",
    };
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should have a title", () => {
    expect(
      fixture.nativeElement.querySelector("#movieTitle")?.textContent,
    ).toBe("Top Gun");
  });

  it("should have a year", () => {
    expect(fixture.nativeElement.querySelector("#movieYear")?.textContent).toBe(
      "1986",
    );
  });
});
