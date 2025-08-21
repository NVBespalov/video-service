import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';
import { Movie } from '../models/movie.model';

@Injectable({ providedIn: 'root' })
export class MoviesService {
  private readonly moviesSubject = new BehaviorSubject<Movie[]>([
    { id: 1, name: 'The Matrix', isOnline: false },
    { id: 2, name: 'Inception', isOnline: true },
    { id: 3, name: 'Interstellar', isOnline: false },
  ]);

  private nextId = 4;

  getMovies(searchName: string): Observable<Movie[]> {
    const term = (searchName ?? '').trim().toLowerCase();
    return this.moviesSubject.asObservable().pipe(
      map((movies: Movie[]) =>
        term.length ? movies.filter(movie => movie.name.toLowerCase().includes(term)) : movies
      )
    );
  }

  addMovie(name: string): Observable<Movie> {
    const trimmed = (name ?? '').trim();
    const newMovie: Movie = {
      id: this.nextId++,
      name: trimmed,
      isOnline: false,
    };
    this.moviesSubject.next([newMovie, ...this.moviesSubject.value]);
    return of(newMovie);
  }


  updateMovie(movie: Movie): Observable<Movie> {
    const updated = this.moviesSubject.value.map(m =>
      m.id === movie.id ? { ...m, ...movie } : m
    );
    this.moviesSubject.next(updated);
    return of(movie);
  }


  deleteMovie(id: number): Observable<void> {
    const updated = this.moviesSubject.value.filter((movie: Movie) => movie.id !== id);
    this.moviesSubject.next(updated);
    return of(void 0);
  }

  setAllOnline(): Observable<void> {
    const updated = this.moviesSubject.value.map((movie: Movie) => ({ ...movie, isOnline: true }));
    this.moviesSubject.next(updated);
    return of(void 0);
  }
}
