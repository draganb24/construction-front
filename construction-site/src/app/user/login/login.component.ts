import { Component, inject } from '@angular/core';
import { LoginService } from './login.service';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { Router } from '@angular/router';
import { LoginRequestInterface } from './interfaces/login-request.interface';
import { LoginResponseInterface } from './interfaces/login-response.interface';
import { UserRoles } from './enums/user-roles.enum';
import { ToastService } from '../../shared/toast/toast.service';

@Component({
  selector: 'app-login',
  imports: [
    ReactiveFormsModule,
    MatCardModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
  standalone: true
})
export class LoginComponent {

  private router: Router = inject(Router);
  private fb: FormBuilder = inject(FormBuilder);
  private loginService: LoginService = inject(LoginService);
  private toastService: ToastService = inject(ToastService);

  userForm = this.fb.group({
    email: [ '', [ Validators.required, Validators.email ] ],
    password: [ '', Validators.required ]
  });

  login(): void {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      this.toastService.error('Unesite validne kredencijale');
      return;
    }

    const request: LoginRequestInterface = this.userForm.value as LoginRequestInterface;

    this.loginService.login(request).subscribe({
      next: (res: LoginResponseInterface): void => {
        console.log('LOGIN OK', res);

        localStorage.setItem('token', res.token);

        localStorage.setItem('role', res.userEntity.userRole);
        localStorage.setItem('fullName', res.userEntity.fullName);

        this.loginService.isLoggedIn.set(true);

        if (res.userEntity.userRole === UserRoles.ADMIN) {
          this.router.navigateByUrl('/dashboard');
        } else {
          this.router.navigateByUrl('/user/dashboard');
        }
      },
      error: (err: any): void => {
        console.error('Greška tokom login-a:', err);
        this.toastService.error('Greška tokom login-a');
        this.loginService.isLoggedIn.set(false);
      }
    });
  }

}
