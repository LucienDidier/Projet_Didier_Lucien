import { Pollution } from '../../../pollution-declaration/pollution.service';

export class AddFavorite {
	static readonly type = '[Favorites] Add';

	constructor(public readonly pollution: Pollution) {}
}

export class RemoveFavorite {
	static readonly type = '[Favorites] Remove';

	constructor(public readonly pollutionId: number | string) {}
}

export class ClearFavorites {
	static readonly type = '[Favorites] Clear';
}

export class ToggleFavorite {
	static readonly type = '[Favorites] Toggle';

	constructor(public readonly pollution: Pollution) {}
}
