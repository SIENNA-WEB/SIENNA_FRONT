import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { TIENDA_REAL } from './services/modo-tienda';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    {provide: TIENDA_REAL, useValue: true},
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withInMemoryScrolling({ scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled' }),
    ),
    provideHttpClient(),
  ],
};
