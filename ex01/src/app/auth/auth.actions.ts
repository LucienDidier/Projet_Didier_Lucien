export interface LoginPayload {
	email: string;
	nom: string;
	id?: number;
	role?: string;
}

export class Login {
	static readonly type = '[Auth] Login';

	constructor(public readonly payload: LoginPayload) {}
}

export class Logout {
	static readonly type = '[Auth] Logout';
}
