import { State, Action, Selector, StateContext } from '@ngxs/store';
import { Login, Logout } from './auth.actions';

export interface UserProfile {
	id: number;
	email: string;
	nom: string;
	role: string;
}

export interface AuthStateModel {
	user: UserProfile | null;
	isAuthenticated: boolean;
}

const initialState: AuthStateModel = {
	user: null,
	isAuthenticated: false,
};

@State<AuthStateModel>({
	name: 'auth',
	defaults: initialState,
})
export class AuthState {
	@Selector()
	static user(state: AuthStateModel): UserProfile | null {
		return state.user;
	}

	@Selector()
	static isAuthenticated(state: AuthStateModel): boolean {
		return state.isAuthenticated;
	}

	@Selector()
	static username(state: AuthStateModel): string | null {
		return state.user?.nom ?? null;
	}

	@Action(Login)
	login(ctx: StateContext<AuthStateModel>, { payload }: Login): void {
		ctx.patchState({
			user: {
				id: payload.id ?? 0,
				email: payload.email,
				nom: payload.nom,
				role: payload.role ?? 'user',
			},
			isAuthenticated: true,
		});
	}

	@Action(Logout)
	logout(ctx: StateContext<AuthStateModel>): void {
		ctx.setState(initialState);
	}
}
