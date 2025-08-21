import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { Movie } from '../../models/movie.model';

@Component({
  selector: 'app-movie',
  templateUrl: './movie.component.html',
  styleUrls: ['./movie.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MovieComponent {
  @Input() movie!: Movie;

  @Output() toggleOnline = new EventEmitter<Movie>();
  @Output() delete = new EventEmitter<Movie>();

  onToggleOnline(checked: boolean): void {
    this.toggleOnline.emit({ ...this.movie, isOnline: checked });
  }

  onDelete(): void {
    this.delete.emit(this.movie);
  }
}
