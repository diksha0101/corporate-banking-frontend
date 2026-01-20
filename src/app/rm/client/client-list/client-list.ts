import { Component, OnInit } from '@angular/core';
import { ClientService } from '../../../core/services/client.service';
import { Client } from '../../../models/client.model';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-client-list',
  standalone: false,
  templateUrl: './client-list.html'
})
export class ClientList implements OnInit {

  clients: Client[] = [];
  filteredClients: Client[] = [];
  searchTerm: string = '';
  selectedIndustry: string = '';

  industries = ['Manufacturing', 'IT Services', 'Healthcare', 'Finance', 'Retail', 'Construction', 'Other'];
  
  constructor(
    private clientService: ClientService,
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    // Check authentication status
    console.log('Auth Status - Logged in:', this.authService.isLoggedIn());
    console.log('Auth Status - User role:', this.authService.getUserRole());
    console.log('Auth Status - Token exists:', !!this.authService.getToken());
    
    this.loadClients();
  }

  loadClients(): void {
    this.clientService.getMyClients()
      .subscribe({
        next: (data) => {
          console.log('ClientService - Success:', data);
          this.clients = data;
          this.filteredClients = data;
        },
        error: (error) => {
          console.error('ClientService - Error:', error);
          console.error('Error status:', error.status);
          console.error('Error message:', error.message);
          console.error('Full error:', JSON.stringify(error, null, 2));
        }
      });
  }

  filterClients(): void {
    this.filteredClients = this.clients.filter(client => {
      const matchesSearch = !this.searchTerm || 
        client.companyName.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        client.primaryContact.name.toLowerCase().includes(this.searchTerm.toLowerCase());
      
      const matchesIndustry = !this.selectedIndustry || client.industry === this.selectedIndustry;
      
      return matchesSearch && matchesIndustry;
    });
  }

  viewClientDetails(clientId: string): void {
    this.router.navigate(['/rm/clients', clientId]);
  }

  onSearchChange(): void {
    this.filterClients();
  }

  onIndustryChange(): void {
    this.filterClients();
  }
}
