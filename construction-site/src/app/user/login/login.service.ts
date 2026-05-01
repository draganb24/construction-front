import { Injectable, signal, WritableSignal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LoginRequestInterface } from './interfaces/login-request.interface';
import { LoginResponseInterface } from './interfaces/login-response.interface';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class LoginService {

  constructor(private http: HttpClient) {}

  private readonly LOGIN_URL: string = environment.api.login;
  isLoggedIn: WritableSignal<boolean> = signal<boolean>(!!localStorage.getItem('token'));

  login(request: LoginRequestInterface):Observable<LoginResponseInterface> {
    return this.http.post<LoginResponseInterface>(this.LOGIN_URL, request);
  }

  get token(): string | null {
    return localStorage.getItem('token');
  }

  get role(): 'ADMIN' | 'USER' | null {
    return localStorage.getItem('role') as any;
  }

  get fullName(): string | null {
    return localStorage.getItem('fullName');
  }

  logout(): void {
    localStorage.clear();
  }

}
