import { Component, WritableSignal } from '@angular/core';
import { MatToolbar } from '@angular/material/toolbar';
import { MatButton } from '@angular/material/button';
import { Router } from '@angular/router';
import { LoginService } from '../../user/login/login.service';

@Component({
  selector: 'app-navbar',
  imports: [
    MatToolbar,
    MatButton,
  ],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent {

  constructor(private loginService: LoginService,
              private router: Router) {}

  get isLoggedIn(): boolean {
    return this.loginService.isLoggedIn();
  }

  logout(): void {
    this.loginService.logout();
    this.loginService.isLoggedIn.set(false);
    this.router.navigateByUrl('/login');
  }
}
