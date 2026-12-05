import { ApplicationConfig } from '@angular/core';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { withNgxsStoragePlugin } from '@ngxs/storage-plugin';
import { provideStore } from '@ngxs/store';
import { authInterceptor } from './auth/auth.interceptor';
import { AuthState } from './auth/auth.state';
import { FavoritesState } from './core/states/favorites/favorites.state';
import { appRoutes } from './app.routes';

export const appConfig: ApplicationConfig = {
	providers: [
		provideHttpClient(withInterceptors([authInterceptor])),
		provideRouter(appRoutes),
		provideStore([AuthState, FavoritesState]),
		withNgxsStoragePlugin({ keys: ['auth', 'favorites'] }),
	],
};
