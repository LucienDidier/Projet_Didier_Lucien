import { Action, Selector, State, StateContext } from '@ngxs/store';
import { Pollution } from '../../../pollution-declaration/pollution.service';
import {
	AddFavorite,
	ClearFavorites,
	RemoveFavorite,
	ToggleFavorite,
} from './favorites.actions';

export interface FavoritesStateModel {
	items: Pollution[];
}

const initialState: FavoritesStateModel = {
	items: [],
};

function sameId(left: number | string, right: number | string): boolean {
	return String(left) === String(right);
}

@State<FavoritesStateModel>({
	name: 'favorites',
	defaults: initialState,
})
export class FavoritesState {
	@Selector()
	static items(state: FavoritesStateModel): Pollution[] {
		return state.items;
	}

	@Selector()
	static countFavorites(state: FavoritesStateModel): number {
		return state.items.length;
	}

	@Selector()
	static favoriteIds(state: FavoritesStateModel): Array<number | string> {
		return state.items.map((item) => item.id);
	}

	@Action(AddFavorite)
	addFavorite(
		ctx: StateContext<FavoritesStateModel>,
		{ pollution }: AddFavorite,
	): void {
		const items = ctx.getState().items;
		if (!items.some((item) => sameId(item.id, pollution.id))) {
			ctx.patchState({ items: [...items, pollution] });
		}
	}

	@Action(RemoveFavorite)
	removeFavorite(
		ctx: StateContext<FavoritesStateModel>,
		{ pollutionId }: RemoveFavorite,
	): void {
		ctx.patchState({
			items: ctx.getState().items.filter((item) => !sameId(item.id, pollutionId)),
		});
	}

	@Action(ClearFavorites)
	clearFavorites(ctx: StateContext<FavoritesStateModel>): void {
		ctx.setState(initialState);
	}

	@Action(ToggleFavorite)
	toggleFavorite(
		ctx: StateContext<FavoritesStateModel>,
		{ pollution }: ToggleFavorite,
	): void {
		const items = ctx.getState().items;
		ctx.patchState({
			items: items.some((item) => sameId(item.id, pollution.id))
				? items.filter((item) => !sameId(item.id, pollution.id))
				: [...items, pollution],
		});
	}
}
