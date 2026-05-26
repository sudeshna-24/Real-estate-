import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl:'./navbar.css'
})
export class NavbarComponent {

  constructor(private router: Router) { }

  get userName(): string {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    return user.name || '';
  }

  logout(): void {
    localStorage.removeItem('user');
    this.router.navigate(['/login']);
  }
}
