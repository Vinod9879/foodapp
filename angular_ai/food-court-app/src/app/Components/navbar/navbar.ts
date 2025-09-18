import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Auth } from '../../Services/auth';
@Component({
  selector: 'app-navbar',
  standalone: false,
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar implements OnInit{
  isLoggedIn: boolean = false;
  username: string = '';

  constructor(private authService: Auth, private router: Router) { }

  ngOnInit(): void {
    this.checkLoginStatus();
  }

  checkLoginStatus(): void {
    this.isLoggedIn = this.authService.isLoggedIn();
    const user = this.authService.getCurrentUser();
    if (user) {
      this.username = user.username;
    }
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
    this.checkLoginStatus();
  }

}
