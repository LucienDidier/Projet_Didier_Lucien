import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { Store } from '@ngxs/store';
import { catchError, throwError } from 'rxjs';
import { Logout } from './auth.actions';
import { AuthService } from './auth.service';

export const authInterceptor: HttpInterceptorFn = (request, next) => {
	const auth = inject(AuthService);
	const store = inject(Store);
	const router = inject(Router);
	const token = auth.token;
	const authenticatedRequest = token
		? request.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
		: request;

	return next(authenticatedRequest).pipe(
		catchError((error: unknown) => {
			if (error instanceof HttpErrorResponse && error.status === 401 && token) {
				auth.logout();
				store.dispatch(new Logout());
				void router.navigateByUrl('/connexion');
			}
			return throwError(() => error);
		}),
	);
};
