import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CreditReviewService } from '../services/credit-review.service';
import { ClientService } from '../../core/services/client.service';
import { CreditRequest } from '../../models/credit-request.model';
import { Client } from '../../models/client.model';

@Component({
  selector: 'app-credit-review',
  standalone: false,
  templateUrl: './credit-review.html',
  styleUrls: ['./credit-review.css']
})
export class CreditReviewComponent implements OnInit {

  requests: CreditRequest[] = [];
  clients: { [key: string]: Client } = {};
  loading: boolean = true;
  reviewForm!: FormGroup;
  selectedRequest?: CreditRequest;

  constructor(
    private creditReviewService: CreditReviewService,
    private clientService: ClientService,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.initializeReviewForm();
    this.loadAllRequests();
  }

  initializeReviewForm(): void {
    this.reviewForm = this.fb.group({
      remarks: ['', Validators.required]
    });
  }

  loadAllRequests(): void {
    this.creditReviewService.getAllCreditRequests()
      .subscribe({
        next: (requests) => {
          console.log('CreditReviewComponent - All requests loaded:', requests);
          console.log('CreditReviewComponent - Requests length:', requests.length);
          this.requests = requests;
          this.loadClientDetails();
        },
        error: (err) => {
          console.error('CreditReviewComponent - Error loading requests:', err);
          this.loading = false;
        }
      });
  }

  loadClientDetails(): void {
    const clientIds = [...new Set(this.requests.map(req => req.clientId))];
    
    if (clientIds.length === 0) {
      this.loading = false;
      return;
    }

    let loadedCount = 0;
    clientIds.forEach(clientId => {
      this.clientService.getClientById(clientId)
        .subscribe({
          next: (client) => {
            this.clients[clientId] = client;
            loadedCount++;
            if (loadedCount === clientIds.length) {
              this.loading = false;
            }
          },
          error: (err) => {
            console.error('CreditReviewComponent - Error loading client:', clientId, err);
            loadedCount++;
            if (loadedCount === clientIds.length) {
              this.loading = false;
            }
          }
        });
    });
  }

  getClientName(clientId: string): string {
    const client = this.clients[clientId];
    return client ? client.companyName : 'Unknown Client';
  }

  selectRequest(request: CreditRequest): void {
    this.selectedRequest = request;
    this.reviewForm.reset();
  }

  approveRequest(): void {
    if (!this.selectedRequest || this.reviewForm.invalid) return;

    this.creditReviewService.approveRequest(
      this.selectedRequest.id!,
      this.reviewForm.value.remarks
    ).subscribe({
      next: () => {
        alert('Credit request approved successfully!');
        this.selectedRequest = undefined;
        this.loadAllRequests();
      },
      error: (err) => {
        console.error('CreditReviewComponent - Error approving request:', err);
        alert('Failed to approve credit request');
      }
    });
  }

  rejectRequest(): void {
    if (!this.selectedRequest || this.reviewForm.invalid) return;

    this.creditReviewService.rejectRequest(
      this.selectedRequest.id!,
      this.reviewForm.value.remarks
    ).subscribe({
      next: () => {
        alert('Credit request rejected successfully!');
        this.selectedRequest = undefined;
        this.loadAllRequests();
      },
      error: (err) => {
        console.error('CreditReviewComponent - Error rejecting request:', err);
        alert('Failed to reject credit request');
      }
    });
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'Approved': return 'status-approved';
      case 'Rejected': return 'status-rejected';
      default: return 'status-pending';
    }
  }

  refreshRequests(): void {
    this.loading = true;
    this.loadAllRequests();
  }
}
