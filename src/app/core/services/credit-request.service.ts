import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environments';
import { CreditRequest } from '../../models/credit-request.model';

@Injectable({
  providedIn: 'root'
})
export class CreditRequestService {

  private apiUrl = `${environment.apiUrl}/credits`;

  constructor(private http: HttpClient) {}

  create(request: CreditRequest): Observable<CreditRequest> {
    return this.http.post<CreditRequest>(this.apiUrl, request);
  }

  getAllRequests(): Observable<CreditRequest[]> {
    return this.http.get<CreditRequest[]>(`${this.apiUrl}/my`);
  }
  
  updateStatus(
    id: string,
    status: 'Approved' | 'Rejected',
    remarks: string
  ): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}/status`, {
      status,
      remarks
    });
  }
}
