import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.css',
})


export class LoginComponent {

  loginForm: FormGroup;

  loading: boolean = false;
  errorMessage: string = '';
  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {

    //REACTIVE FORM I HAVE VALIDATED
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  
submit(): void {
  if (this.loginForm.invalid) return;

  this.loading = true;
  this.errorMessage = '';


  this.authService.login(this.loginForm.value).subscribe({
    next: (token: string) => {
      const role = this.authService.getUserRole();
      console.log('Decoded role:', role);
      localStorage.setItem('jwt', token);

      if (role === 'ADMIN') {
        this.router.navigate(['/admin']);
      } else if (role === 'RM') {
        this.router.navigate(['/rm']);
      } else if (role === 'ANALYST') {
        this.router.navigate(['/analyst']);
      } else {
        console.error('Unknown role:', role);
      }

      this.loading = false;
    },
    error: () => {
      this.errorMessage = 'Invalid username or password';
      this.loading = false;
    }
  });
}


}


