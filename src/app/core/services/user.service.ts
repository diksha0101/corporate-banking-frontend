import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environments';
import { User } from '../../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private apiUrl = `${environment.apiUrl}/auth/register`;

  constructor(private http: HttpClient) {}

  getAllUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl);
  }

  createUser(user: User): Observable<User> {
    console.log('UserService - Creating user:', user);
    console.log('UserService - API URL:', this.apiUrl);
    return this.http.post<User>(this.apiUrl, user);
  }

  toggleStatus(userId: string): Observable<void> {
    return this.http.patch<void>(`${this.apiUrl}/${userId}/status`, {});
  }
}
