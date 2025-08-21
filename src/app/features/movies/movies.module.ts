import { NgModule } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { MoviesRoutingModule } from './movies-routing.module';

import { MoviesListComponent } from './components/movies-list/movies-list.component';
import { MovieComponent } from './components/movie/movie.component';

@NgModule({
  declarations: [
    MoviesListComponent,
    MovieComponent,
  ],
  imports: [
    SharedModule,
    MoviesRoutingModule,
  ],
})
export class MoviesModule {}
