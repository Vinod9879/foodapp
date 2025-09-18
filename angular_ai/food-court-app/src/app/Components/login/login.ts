import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { User } from '../../Models/user';
import { Auth } from '../../Services/auth';
@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
 user: User = { id: 0, username: '', password: '' };
  errorMessage: string = '';

  constructor(private authService: Auth, private router: Router) { }

  onLoginSubmit(): void {
    this.authService.getUsers().subscribe(
      (      users: any[]) => {
        const foundUser = users.find((u: { username: any; password: any; }) => u.username === this.user.username && u.password === this.user.password);
        if (foundUser) {
          this.authService.login(foundUser);
          this.router.navigate(['/menu']);
          window.location.reload(); // Force a refresh of the navbar
        } else {
          this.errorMessage = 'Invalid username or password.';
        }
      },
      (      error: any) => {
        this.errorMessage = 'Could not connect to the server. Please try again later.';
      }
    );
  }

  onRegister(): void {
    this.authService.getUsers().subscribe((users: any[]) => {
      const existingUser = users.find((u: { username: any; }) => u.username === this.user.username);
      if (existingUser) {
        this.errorMessage = 'Username already exists.';
      } else {
        this.authService.register(this.user).subscribe(() => {
          this.onLoginSubmit();
        });
      }
    });
  }
}
