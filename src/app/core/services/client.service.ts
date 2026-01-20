import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environments';
import { Client } from '../../models/client.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class ClientService {

  private apiUrl = `${environment.apiUrl}`;

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) {}

  private getAuthHeaders(): HttpHeaders {
    const token = this.authService.getToken();
    console.log('ClientService - Token for manual injection:', !!token);
    
    if (token) {
      return new HttpHeaders({
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      });
    }
    return new HttpHeaders({ 'Content-Type': 'application/json' });
  }

  createClient(client: Client): Observable<Client> {
    console.log('ClientService - Creating client with manual token injection');
    return this.http.post<Client>(`${this.apiUrl}/rm/clients`, client, { headers: this.getAuthHeaders() });
  }

  getMyClients(): Observable<Client[]> {
    console.log('ClientService - Making request to:', `${this.apiUrl}`);
    console.log('ClientService - Using manual token injection as fallback');
    return this.http.get<Client[]>(`${this.apiUrl}/clients`, { headers: this.getAuthHeaders() });
  }

  getClientById(id: string): Observable<Client> {
    console.log('ClientService - Getting client by ID with manual token injection');
    return this.http.get<Client>(`${this.apiUrl}/${id}`, { headers: this.getAuthHeaders() });
  }

  updateClient(id: string, client: Client): Observable<Client> {
    console.log('ClientService - Updating client with manual token injection');
    return this.http.put<Client>(`${this.apiUrl}/${id}`, client, { headers: this.getAuthHeaders() });
  }
}
