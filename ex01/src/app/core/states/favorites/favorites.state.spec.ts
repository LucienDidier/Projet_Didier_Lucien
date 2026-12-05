import { TestBed } from '@angular/core/testing';
import { provideStore, Store } from '@ngxs/store';
import { Pollution } from '../../../pollution-declaration/pollution.service';
import {
	AddFavorite,
	ClearFavorites,
	RemoveFavorite,
	ToggleFavorite,
} from './favorites.actions';
import { FavoritesState } from './favorites.state';

describe('FavoritesState', () => {
	const pollution: Pollution = {
		id: 1,
		title: 'Déchets au bord de la Seine',
		type: 'Plastique',
		description: 'Des déchets sont visibles au bord de la rivière.',
		observedAt: '2026-06-12',
		dangerLevel: 15,
		location: 'Paris',
		latitude: 48.85,
		longitude: 2.35,
		photoUrl: '',
	};

	beforeEach(() => {
		TestBed.configureTestingModule({
			providers: [provideStore([FavoritesState])],
		});
	});

	it('adds an item only once and exposes the item count', () => {
		const store = TestBed.inject(Store);

		store.dispatch(new AddFavorite(pollution));
		store.dispatch(new AddFavorite({ ...pollution, id: '1' }));

		expect(store.selectSnapshot(FavoritesState.items)).toEqual([pollution]);
		expect(store.selectSnapshot(FavoritesState.countFavorites)).toBe(1);
	});

	it('toggles, removes, and clears favorites', () => {
		const store = TestBed.inject(Store);

		store.dispatch(new ToggleFavorite(pollution));
		expect(store.selectSnapshot(FavoritesState.countFavorites)).toBe(1);

		store.dispatch(new RemoveFavorite('1'));
		expect(store.selectSnapshot(FavoritesState.items)).toEqual([]);

		store.dispatch(new ToggleFavorite(pollution));
		store.dispatch(new ClearFavorites());
		expect(store.selectSnapshot(FavoritesState.items)).toEqual([]);
	});
});
