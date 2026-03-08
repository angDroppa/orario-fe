import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, distinctUntilChanged, map, of, ReplaySubject, tap } from 'rxjs';
import { JwtService } from './jwt.service';
import { User } from '../entities/user.entity';
import { Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  protected http = inject(HttpClient);
  protected jwtSrv = inject(JwtService);
  protected router = inject(Router);

  protected _currentUser$ = new ReplaySubject<User | null>(1);
  currentUser$ = this._currentUser$.asObservable();

  url= 'http://localhost:5180';

  isAuthenticated$ = this.currentUser$
    .pipe(
      map(user => !!user),
      distinctUntilChanged()
    );

  constructor() {
    // this.fetchUser().subscribe();
    const tokenValid = this.jwtSrv.areTokensValid();
    if (!tokenValid) {
      this.logout();
    } else {
      const user = this.jwtSrv.getPayload<User>();
      this._currentUser$.next(user);
      // Recupera dati completi dal backend
      // this.fetchUser().subscribe();
    }
  }


  login(email: string, password: string) {
    return this.http.post<any>(`${this.url}/api/auth/login`, { email, password })
      .pipe(
        tap(res => localStorage.setItem('currentUser', JSON.stringify(res.user))),
        tap(res => this.jwtSrv.setToken(res.accessToken, res.refreshToken)),
        tap(res => this._currentUser$.next(res.user)),
        map(res => res.user)
      );
  }

  refresh() {
    const authTokens = this.jwtSrv.getToken();
    if (!authTokens) {
      throw new Error('Missing refresh token');
    }
    return this.http.post<{ token: string, refreshToken: string }>(`${this.url}/api/auth/refresh`, { refreshToken: authTokens.refreshToken })
      .pipe(
        tap(res => this.jwtSrv.setToken(res.token, res.refreshToken)),
        tap(_ => {
          const user = this.jwtSrv.getPayload<User>();
          this._currentUser$.next(user);
        })
      );
  }

  fetchUser() {
    console.log('fetching user info');
    return this.http.get<User>(`${this.url}/api/auth/me`)
      .pipe(
        catchError(_ => {
          return of(null);
        }),
        tap(user => this._currentUser$.next(user))
      );
  }

  logout() {
    this.jwtSrv.removeToken();
    this._currentUser$.next(null);
    localStorage.removeItem('currentUser');
    this.router.navigate(['/login']);
  }

}
