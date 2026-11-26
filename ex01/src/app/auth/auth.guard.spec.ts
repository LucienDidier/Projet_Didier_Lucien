import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { provideStore, Store } from '@ngxs/store';
import { Login } from './auth.actions';
import { authGuard } from './auth.guard';
import { AuthService } from './auth.service';
import { AuthState } from './auth.state';

describe('authGuard', () => {
	it('redirects anonymous users to login with the requested URL', () => {
		TestBed.configureTestingModule({
			providers: [
				provideRouter([]),
				provideStore([AuthState]),
				{ provide: AuthService, useValue: { isAuthenticated: () => false } },
			],
		});

		const result = TestBed.runInInjectionContext(() =>
			authGuard({} as never, { url: '/pollutions' } as never),
		);

		expect(result).toEqual(
			TestBed.inject(Router).parseUrl('/connexion?returnUrl=%2Fpollutions'),
		);
	});

	it('allows authenticated users', () => {
		TestBed.configureTestingModule({
			providers: [
				provideRouter([]),
				provideStore([AuthState]),
				{ provide: AuthService, useValue: { isAuthenticated: () => true } },
			],
		});
		TestBed.inject(Store).dispatch(
			new Login({ email: 'user@example.com', nom: 'Utilisateur', id: 1 }),
		);

		const result = TestBed.runInInjectionContext(() =>
			authGuard({} as never, { url: '/pollutions' } as never),
		);

		expect(result).toBe(true);
	});
});
