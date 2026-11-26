import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Store } from '@ngxs/store';
import { Logout } from './auth.actions';
import { AuthService } from './auth.service';
import { AuthState } from './auth.state';

export const authGuard: CanActivateFn = (_route, state) => {
	const auth = inject(AuthService);
	const store = inject(Store);
	const router = inject(Router);

	const hasValidToken = auth.isAuthenticated();
	const isAuthenticated = store.selectSnapshot(AuthState.isAuthenticated);

	if (isAuthenticated && hasValidToken) {
		return true;
	}

	if (isAuthenticated) {
		store.dispatch(new Logout());
	}

	return router.createUrlTree(['/connexion'], {
		queryParams: { returnUrl: state.url },
	});
};
