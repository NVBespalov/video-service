import {NgModule, Optional, SkipSelf} from '@angular/core';

@NgModule({
  providers: [],
})
export class CoreModule {
  constructor(@Optional() @SkipSelf() parent: CoreModule | null) {
    if (parent) {
      throw new Error('CoreModule должен импортироваться только в AppModule.');
    }
  }
}
