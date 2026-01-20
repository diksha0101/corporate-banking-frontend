import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ClientService } from '../../../core/services/client.service';
import { Client } from '../../../models/client.model';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-client-details',
  standalone: false,
  templateUrl: './client-details.html'
})
export class ClientDetails implements OnInit {

  client: Client | null = null;
  editMode: boolean = false;
  editForm!: FormGroup;
  loading: boolean = true;
  error: string = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private clientService: ClientService,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    const clientId = this.route.snapshot.paramMap.get('id');
    if (clientId) {
      this.loadClientDetails(clientId);
      this.initializeEditForm();
    } else {
      this.error = 'Client ID not provided';
      this.loading = false;
    }
  }

  initializeEditForm(): void {
    this.editForm = this.fb.group({
      companyName: [''],
      industry: [''],
      address: [''],
      primaryContact: this.fb.group({
        name: [''],
        email: [''],
        phone: ['']
      }),
      annualTurnover: [0],
      documentsSubmitted: [false]
    });
  }

  loadClientDetails(clientId: string): void {
    this.clientService.getClientById(clientId)
      .subscribe({
        next: (client) => {
          this.client = client;
          this.editForm.patchValue(client);
          this.loading = false;
        },
        error: (err) => {
          this.error = 'Failed to load client details';
          this.loading = false;
          console.error('Error loading client:', err);
        }
      });
  }

  toggleEditMode(): void {
    this.editMode = !this.editMode;
    if (this.editMode && this.client) {
      this.editForm.patchValue(this.client);
    }
  }

  updateClient(): void {
    if (this.editForm.invalid || !this.client) return;

    const updatedClient = { ...this.editForm.value, id: this.client.id };
    
    this.clientService.updateClient(this.client.id!, updatedClient)
      .subscribe({
        next: (updated) => {
          this.client = updated;
          this.editMode = false;
          alert('Client updated successfully!');
        },
        error: (err) => {
          console.error('Error updating client:', err);
          alert('Failed to update client');
        }
      });
  }

  cancelEdit(): void {
    this.editMode = false;
    if (this.client) {
      this.editForm.patchValue(this.client);
    }
  }

  goBack(): void {
    this.router.navigate(['/rm/clients']);
  }
}
