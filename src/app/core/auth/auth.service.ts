// import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root'
// })
// export class AuthService {

//   constructor() { }
// }

import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  isLoggedIn = true; // Always logged in for demo
  userData = {
    name: 'Demo Admin',
    email: 'admin@demo.com',
    roles: ['Admin'], // Grant all permissions
  };

  constructor() {}

  login(credentials: any): Observable<any> {
    return of({
      success: true,
      token: 'mock-token',
      user: this.userData,
    });
  }

  checkAuth(): Observable<boolean> {
    return of(true);
  }

  logout(): void {
    // No action needed
  }

  getToken(): string {
    return 'mock-token';
  }

  isAuthenticated(): boolean {
    return true;
  }
}
