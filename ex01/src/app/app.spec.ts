import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideStore } from '@ngxs/store';
import { App } from './app';
import { appRoutes } from './app.routes';
import { AuthState } from './auth/auth.state';
import { AuthService } from './auth/auth.service';
import { FavoritesState } from './core/states/favorites/favorites.state';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        provideRouter(appRoutes),
        provideStore([AuthState, FavoritesState]),
        {
          provide: AuthService,
          useValue: { isAuthenticated: () => false, logout: vi.fn() },
        },
      ],
    })
      .compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('renders the router outlet and public navigation', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('router-outlet')).toBeTruthy();
    expect(compiled.querySelector('a[routerLink="/connexion"]')).toBeTruthy();
  });
});
