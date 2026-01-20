import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environments';
import { CreditRequest } from '../../models/credit-request.model';
import { AuthService } from '../../core/services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class CreditReviewService {

  private apiUrl = `${environment.apiUrl}/credit-requests`;

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) {}

  private getAuthHeaders(): HttpHeaders {
    const token = this.authService.getToken();
    console.log('CreditReviewService - Token for manual injection:', !!token);
    
    if (token) {
      return new HttpHeaders({
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      });
    }
    return new HttpHeaders({ 'Content-Type': 'application/json' });
  }

  getAllCreditRequests(): Observable<CreditRequest[]> {
    console.log('CreditReviewService - Getting all credit requests with manual token injection');
    return this.http.get<CreditRequest[]>(`${this.apiUrl}`, { headers: this.getAuthHeaders() });
  }

  approveRequest(id: string, remarks: string): Observable<void> {
    console.log('CreditReviewService - Approving credit request with manual token injection');
    return this.http.put<void>(`${this.apiUrl}/${id}/status`, {
      status: 'Approved',
      remarks
    }, { headers: this.getAuthHeaders() });
  }

  rejectRequest(id: string, remarks: string): Observable<void> {
    console.log('CreditReviewService - Rejecting credit request with manual token injection');
    return this.http.put<void>(`${this.apiUrl}/${id}/status`, {
      status: 'Rejected',
      remarks
    }, { headers: this.getAuthHeaders() });
  }
}
