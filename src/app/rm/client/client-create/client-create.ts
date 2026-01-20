import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ClientService } from '../../../core/services/client.service';
import { Client } from "../../../models/client.model";

@Component({
  standalone: false,
  selector: 'app-client-create',
  templateUrl: './client-create.html'
})
export class ClientCreate implements OnInit {

  clientForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private clientService: ClientService
  ) {}

  ngOnInit(): void {
    this.clientForm = this.fb.group({
      companyName: ['', Validators.required],
      industry: ['', Validators.required],
      address: ['', Validators.required],
      primaryContact: this.fb.group({
        name: ['', Validators.required],
        email: ['', [Validators.required, Validators.email]],
        phone: ['', Validators.required]
      }),
      annualTurnover: [0, Validators.min(1)],
      documentsSubmitted: [false]
    });
  }

  submit(): void {
    if (this.clientForm.invalid) return;

    this.clientService.createClient(this.clientForm.value as Client)
      .subscribe(() => {
        alert('Client created');
        this.clientForm.reset();
      });
  }
}
