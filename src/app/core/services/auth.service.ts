import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { jwtDecode } from 'jwt-decode';

import { environment } from '../../../environments/environments';
import { TokenService } from './token.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(
    private http: HttpClient,
    private tokenService: TokenService
  ) {}

  
  login(credentials: { username: string; password: string }): Observable<string> {
    return this.http
      .post(
        `${environment.apiUrl}/auth/login`,
        credentials,
        { responseType: 'text' }
      )
      .pipe(
        tap(token => this.tokenService.setToken(token))
      );
  }

  
  getToken(): string | null {
    return this.tokenService.getToken();
  }

  getUserRole(): string | null {
    const token = this.getToken();
    if (!token) return null;

    const decoded: any = jwtDecode(token);
    return decoded.role;
  }

  logout(): void {
    this.tokenService.clear();
  }

  isLoggedIn(): boolean {
    return !!this.tokenService.getToken() &&
           !this.tokenService.isTokenExpired();
  }
}
