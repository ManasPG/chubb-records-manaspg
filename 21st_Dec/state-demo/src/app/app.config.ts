import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners
} from '@angular/core';

import { provideStore } from '@ngrx/store';

import { libraryReducer } from '../app/app.reducer';

export const appConfig: ApplicationConfig = {

  providers: [

    provideBrowserGlobalErrorListeners(),

    provideStore({
      books: libraryReducer
    })

  ]

};