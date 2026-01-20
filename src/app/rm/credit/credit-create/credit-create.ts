import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

import { CreditRequestService } from '../../../core/services/credit-request.service';
import { CreditRequest } from '../../../models/credit-request.model';

@Component({
  selector: 'app-credit-create',
  templateUrl: './credit-create.html',
  standalone: false
})
export class CreditCreate implements OnInit {

  creditForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private creditService: CreditRequestService
  ) {}

  ngOnInit(): void {
    this.creditForm = this.fb.group({
      clientId: ['', Validators.required],
      requestAmount: [0, [Validators.required, Validators.min(1)]],
      tenureMonths: [1, [Validators.required, Validators.min(1)]],
      purpose: ['', Validators.required]
    });
  }

  submit(): void {
    if (this.creditForm.invalid) return;

    this.creditService.create(this.creditForm.value as CreditRequest)
      .subscribe(() => {
        alert('Credit request submitted');
        this.creditForm.reset();
      });
  }
}
