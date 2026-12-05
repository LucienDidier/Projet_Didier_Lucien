import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { Store } from '@ngxs/store';
import { Logout } from './auth/auth.actions';
import { AuthService } from './auth/auth.service';
import { AuthState } from './auth/auth.state';
import { FavoritesState } from './core/states/favorites/favorites.state';

@Component({
  imports: [RouterLink, RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly auth = inject(AuthService);
  private readonly store = inject(Store);
  protected readonly isAuthenticated = this.store.selectSignal(
    AuthState.isAuthenticated,
  );
  protected readonly username = this.store.selectSignal(AuthState.username);
  protected readonly favoriteCount = this.store.selectSignal(FavoritesState.countFavorites);
  private readonly router = inject(Router);

  protected logout(): void {
    this.auth.logout();
    this.store.dispatch(new Logout());
    void this.router.navigateByUrl('/connexion');
  }
}
