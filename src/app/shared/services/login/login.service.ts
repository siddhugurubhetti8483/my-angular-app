// import { Injectable } from '@angular/core';
// import { Router } from '@angular/router';
// import {
//   HttpClient,
//   HttpErrorResponse,
//   HttpHeaders,
// } from '@angular/common/http';
// import { AuthenticatedResponse } from 'src/app/_interfaces/AuthenticatedResponse';
// import { LoginModel } from 'src/app/_interfaces/login.model';
// import { map, of } from 'rxjs';
// import { OidcSecurityService } from 'angular-auth-oidc-client';
// import { Observable } from 'rxjs';
// import { environment } from '../../../../environments/environment';
// import { JwtHelperService } from '@auth0/angular-jwt';

// @Injectable({
//   providedIn: 'root',
// })
// export class LoginService {
//   private serverUrl = environment.baseURL;
//   private api = 'api';
//   private apiAuthenticateUrl = this.serverUrl + this.api + '/Login';
//   private loginUrl = this.apiAuthenticateUrl + '/ValidateLogin';
//   private changepwdUrl = this.apiAuthenticateUrl + '/ChangePassword';
//   constructor(
//     private oidcSecurityService: OidcSecurityService,
//     private router: Router,
//     private http: HttpClient,
//     private jwtHelper: JwtHelperService
//   ) {}

//   get signedIn() {
//     return this.oidcSecurityService.isAuthenticated$;
//   }
//   get userData() {
//     return this.oidcSecurityService.userData$;
//   }

//   checkAuth() {
//     // return this.oidcSecurityService.checkAuth().subscribe((result) => {
//     //   if (localStorage.getItem('localstoragetoken') == null) {
//     //     if (result.isAuthenticated == true) {
//     //       this.router.navigate(['./login']);
//     //       const token = result.accessToken;
//     //        localStorage.setItem('localstoragetoken', token);
//     //     }
//     //   }
//     // });
//     this.router.navigate(['./login']);
//   }
//   getToken() {
//     return localStorage.getItem('localstoragetoken');
//   }
//   get isLoggedIn(): boolean {

//     let authToken = (localStorage.getItem('localstoragetoken') && !this.jwtHelper.isTokenExpired(localStorage.getItem('localstoragetoken')));
//     return  authToken ? true : false;
//     //return true;
//   }
//   signIn(username: string, password: string) {
//     //return of(this.oidcSecurityService.authorize());

//     return this.http.post<any>(this.loginUrl, { username: username, password: password })
//       .pipe(map(user => {
//         // login successful if there's a jwt token in the response
//         if (user.Token) {
//           // store user details and jwt token in local storage to keep user logged in between page refreshes
//           localStorage.setItem('localstoragetoken', user.Token);
//           localStorage.setItem('username', username);
//           localStorage.setItem('userFirstname', user.UserName.FirstName);
//           localStorage.setItem('userLastname', user.UserName.LastName);
//           localStorage.setItem('role', user.UserName.Role);
//           localStorage.setItem('EmployeeId', user.UserName.EmployeeId);
//         }
//         return user;
//       }));
//   }

//   signOut() {
//     let removeToken = localStorage.removeItem('localstoragetoken');
//     if (removeToken == null) {
//       this.router.navigate(['/login']);
//     }
//    // this.oidcSecurityService.logoff();
//   }

//   changePwd(oldpassword: string, newpassword: string) {
//     let username = localStorage.getItem('username');
//     return this.http.put<any>(this.changepwdUrl + `/${newpassword}`, { username: username, password: oldpassword })
//       .pipe(map(user => {

//         return user;
//       }));
//   }

//   forceRefreshSession() {
//     localStorage.removeItem('localstoragetoken');
//     return this.oidcSecurityService.forceRefreshSession();
//   }
//   ngOnDestroy() {
//     localStorage.clear();
//   }
// }

import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class LoginService {
  isLoggedIn = true;

  constructor(private router: Router) {}

  signIn(username: string, password: string): Observable<any> {
    // Mock successful login response
    return of({
      Success: true,
      Token: 'mock-token',
      User: {
        username: username,
        FirstName: 'Demo',
        LastName: 'User',
        Role: 'Admin',
        EmployeeId: '1',
      },
    }).pipe(
      map((user) => {
        localStorage.setItem('localstoragetoken', user.Token);
        localStorage.setItem('username', username);
        localStorage.setItem('userFirstname', user.User.FirstName);
        localStorage.setItem('userLastname', user.User.LastName);
        localStorage.setItem('role', user.User.Role);
        localStorage.setItem('EmployeeId', user.User.EmployeeId);
        return user;
      })
    );
  }

  checkAuth() {
    this.router.navigate(['./login']);
  }

  // get isLoggedIn(): boolean {
  //   return true;
  // }

  signOut() {
    localStorage.removeItem('localstoragetoken');
    this.router.navigate(['/login']);
  }

  changePwd(oldpassword: string, newpassword: string): Observable<any> {
    return of({ success: true });
  }

  forceRefreshSession(): Observable<any> {
    return of({ success: true });
  }
}
