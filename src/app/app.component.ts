// import {
//   Component,
//   OnDestroy,
//   OnInit,
//   EventEmitter,
//   HostListener,
// } from '@angular/core';
// import { Router } from '@angular/router';
// import { SessionKeys } from './core/storage';
// import { LoginService } from './shared/services/login/login.service';
// @Component({
//   selector: 'app-root',
//   templateUrl: './app.component.html',
//   styleUrls: ['./app.component.css'],
// })
// export class AppComponent implements OnDestroy, OnInit {
//   title = 'OneNVops-Angular';

//   constructor(private router: Router, public authService: LoginService) {}
//   ngOnDestroy(): void {
//     localStorage.clear;
//   }
// class AuthService
//   ngOnInit() {
//     if (this.authService.isLoggedIn === false) {
//       this.authService.checkAuth();
//     }
//   }
// }

import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { LoginService } from './shared/services/login/login.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  title = 'OneNVops-Angular';

  constructor(private router: Router, public authService: LoginService) {
    // Initialize mock user data
    localStorage.setItem('role', 'Admin');
    localStorage.setItem('username', 'demo');
    localStorage.setItem('localstoragetoken', 'mock-token');
  }
}
