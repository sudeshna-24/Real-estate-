import { Component, ViewEncapsulation } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
  encapsulation: ViewEncapsulation.None    // ← ADD THIS
})
export class LoginComponent {

  email    = '';
  password = '';
  errorMsg = '';
  loading  = false;

  constructor(private http: HttpClient, private router: Router) { }

  onLogin(): void {
    this.loading  = true;
    this.errorMsg = '';

    this.http.post<any>('http://localhost:5000/api/auth/login', {
      email:    this.email,
      password: this.password
    }).subscribe({
      next: (res) => {
        localStorage.setItem('user', JSON.stringify(res.user));
        this.router.navigate(['/home']);
      },
      error: (err) => {
        this.errorMsg = err.error?.message || 'Invalid email or password.';
        this.loading  = false;
      }
    });
  }
}