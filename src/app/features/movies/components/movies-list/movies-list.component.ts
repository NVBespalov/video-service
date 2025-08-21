import { ChangeDetectionStrategy, Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import {Observable, Subject, combineLatest, of} from 'rxjs';
import { debounceTime, distinctUntilChanged, map, startWith, switchMap } from 'rxjs/operators';
import { MoviesService } from '../../services/movies.service';
import { Movie } from '../../models/movie.model';

@Component({
  selector: 'app-movies-list',
  templateUrl: './movies-list.component.html',
  styleUrls: ['./movies-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MoviesListComponent implements OnInit, OnDestroy {
  movies$!: Observable<Movie[]>;

  searchControl = new FormControl<string>('', { nonNullable: true });

  addForm: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(1)]],
  });

  private destroy$ = new Subject<void>();

  constructor(private moviesService: MoviesService, private fb: FormBuilder) {}

  ngOnInit(): void {
    const search$ = this.searchControl.valueChanges.pipe(
      map(v => (v ?? '').trim()),
      debounceTime(500),
      distinctUntilChanged(),
      map(v => (v.length >= 3 ? v : ''))
    );

    const initial$ = of(this.searchControl.value ?? '').pipe(
      map(v => (v ?? '').trim()),
      map(v => (v.length >= 3 ? v : ''))
    );

    this.movies$ = combineLatest([initial$, search$.pipe(startWith(null))]).pipe(
      map(([initial, latest]) => (latest === null ? initial : latest)),
      switchMap(search => this.moviesService.getMovies(search))
    );
  }

  add(): void {
    if (this.addForm.invalid) return;
    const name = (this.addForm.value.name as string).trim();
    this.moviesService.addMovie(name).subscribe(() => this.addForm.reset());
  }

  toggleOnline(movie: Movie): void {
    this.moviesService.updateMovie(movie).subscribe();
  }

  delete(movie: Movie): void {
    this.moviesService.deleteMovie(movie.id).subscribe();
  }

  setAllOnline(): void {
    this.moviesService.setAllOnline().subscribe();
  }

  trackById(_: number, item: Movie): number {
    return item.id;
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
