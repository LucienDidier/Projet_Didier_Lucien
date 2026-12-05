import { TestBed } from '@angular/core/testing';
import { provideStore, Store } from '@ngxs/store';
import { Login, Logout } from './auth.actions';
import { AuthState } from './auth.state';

describe('AuthState', () => {
	beforeEach(() => {
		TestBed.configureTestingModule({
			providers: [provideStore([AuthState])],
		});
	});

	it('stores the logged-in profile and exposes its selectors', () => {
		const store = TestBed.inject(Store);

		store.dispatch(
			new Login({
				id: 42,
				email: 'user@example.com',
				nom: 'Camille',
			}),
		);

		expect(store.selectSnapshot(AuthState.user)).toEqual({
			id: 42,
			email: 'user@example.com',
			nom: 'Camille',
			role: 'user',
		});
		expect(store.selectSnapshot(AuthState.isAuthenticated)).toBe(true);
		expect(store.selectSnapshot(AuthState.username)).toBe('Camille');
	});

	it('resets the session on logout', () => {
		const store = TestBed.inject(Store);

		store.dispatch(
			new Login({ email: 'user@example.com', nom: 'Camille' }),
		);
		store.dispatch(new Logout());

		expect(store.selectSnapshot(AuthState.user)).toBeNull();
		expect(store.selectSnapshot(AuthState.isAuthenticated)).toBe(false);
		expect(store.selectSnapshot(AuthState.username)).toBeNull();
	});
});
