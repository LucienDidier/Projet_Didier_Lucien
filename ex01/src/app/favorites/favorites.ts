import { Component, inject } from '@angular/core';
import { Store } from '@ngxs/store';
import { ClearFavorites, RemoveFavorite } from '../core/states/favorites/favorites.actions';
import { FavoritesState } from '../core/states/favorites/favorites.state';

@Component({
	selector: 'app-favorites',
	styleUrl: './favorites.scss',
	templateUrl: './favorites.html',
})
export class Favorites {
	private readonly store = inject(Store);
	protected readonly favorites = this.store.selectSignal(FavoritesState.items);

	protected removeFavorite(id: number | string): void {
		this.store.dispatch(new RemoveFavorite(id));
	}

	protected clearFavorites(): void {
		if (this.favorites().length > 0 && window.confirm('Vider tous vos favoris ?')) {
			this.store.dispatch(new ClearFavorites());
		}
	}
}
