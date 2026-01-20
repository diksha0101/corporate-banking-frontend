import { Component, isStandalone, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UserService } from '../../core/services/user.service';
import { User, UserRole } from '../../models/user.model';
import { AuthService } from '../../core/services/auth.service';


@Component({
  selector: 'app-user-management',
  standalone: false,
  templateUrl: './user-management.html',
  styleUrls: ['./user-management.css']
})
export class UserManagement implements OnInit {

  users: User[] = [];
  roles: UserRole[] = ['RM', 'ANALYST'];
  password: string = '';
  userForm!: FormGroup;   
  
  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.initializeForm();
    this.loadUsers();
  }

  private initializeForm(): void {
    this.userForm = this.fb.group({
      username: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      role: ['', Validators.required],
      active: [true]
    });
  }

  loadUsers(): void {
    this.userService.getAllUsers().subscribe(users => {
      this.users = users;
    });
  }

  createUser(): void {
    if (this.userForm.invalid) return;
    
    // Check authentication status
    console.log('Auth Status - Logged in:', this.authService.isLoggedIn());
    console.log('Auth Status - User role:', this.authService.getUserRole());
    console.log('Auth Status - Token exists:', !!this.authService.getToken());
    
    alert('FORM SUBMITTED');
    console.log('FORM SUBMITTED', this.userForm.value);
    this.userService.createUser(this.userForm.value as User)
      .subscribe({
        next: () => {
          console.log('User created successfully');
          this.userForm.reset({ active: true });
          this.loadUsers();
        },
        error: (error) => {
          console.error('Error creating user:', error);
          console.error('Error status:', error.status);
          console.error('Error headers:', error.headers);
          console.error('Full error:', JSON.stringify(error, null, 2));
        }
      });
  }

  toggleStatus(user: User): void {
    if (!user.id) return;

    this.userService.toggleStatus(user.id)
      .subscribe(() => this.loadUsers());
  }
}
