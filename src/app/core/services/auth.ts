import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  login(): void {
    sessionStorage.setItem('isLogged', 'true');
  }

  logout(): void {
    sessionStorage.removeItem('isLogged');
  }

  isAuthenticated(): boolean {
    return !!sessionStorage.getItem('isLogged');
  }
}
