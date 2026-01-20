import { Component, OnInit } from '@angular/core';
import { CreditRequestService } from '../../../core/services/credit-request.service';
import { CreditRequest } from '../../../models/credit-request.model';

@Component({
  selector: 'app-credit-list',
  standalone: false,
  templateUrl: './credit-list.html'
})
export class CreditList implements OnInit {

  requests: CreditRequest[] = [];

  constructor(private creditService: CreditRequestService) {}

  ngOnInit(): void {
    this.creditService.getAllRequests()
      .subscribe(data => this.requests = data);
  }
}
