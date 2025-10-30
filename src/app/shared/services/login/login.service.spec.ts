import { fakeAsync, TestBed } from '@angular/core/testing';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import {
  HttpClient,
  HttpErrorResponse,
  HttpHeaders,
} from '@angular/common/http';
import { AuthenticatedResponse } from 'src/app/_interfaces/AuthenticatedResponse';
import { LoginModel } from 'src/app/_interfaces/login.model';
import { of } from 'rxjs';
import { OidcSecurityService } from 'angular-auth-oidc-client';
import { Observable } from 'rxjs';
import { LoginService } from './login.service';
import { AuthOptions } from 'angular-auth-oidc-client';
import {
  HttpClientTestingModule,
  HttpTestingController,
} from '@angular/common/http/testing';
import { CheckAuthService } from 'angular-auth-oidc-client/lib/check-auth.service';

export class OidcSecurityServiceStub {
  isAuthenticated$() {}
  authorize(configId?: string, authOptions?: AuthOptions) {}
  userData$() {
    {
      name: 'Test User';
    }
  }
  checkAuth(url: string) {
    return of(url);
  }
  forceRefreshSession() {
    sessionStorage.removeItem('localstoragetoken');
  }
  getToken() {
    return 'some_token_eVbnasdQ324';
  }
}
describe('LoginService', () => {
  let oidcService: OidcSecurityService;
  let route: Router;
  let dataservice: LoginService;
  let httpController: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        LoginService,
        { provide: OidcSecurityService, useClass: OidcSecurityServiceStub },
      ],
    });
    dataservice = TestBed.inject(LoginService);
    httpController = TestBed.inject(HttpTestingController);
    it('should be signIn', () => {
      expect(dataservice.signedIn).toBeTruthy();
    });
    it('should be have User data', () => {
      expect(dataservice.userData).toBeTruthy();
    });
    it('should be Authenticated', () => {
      expect(dataservice.checkAuth()).toBeTruthy();
    });
    it('should be logged in', () => {
      expect(dataservice.isLoggedIn).toBeTruthy();
    });
    it('should be signIn', () => {
      expect(dataservice.signIn()).toBeTruthy();
    });
    it('should be sign out', () => {
      expect(dataservice.signOut()).toBeTruthy();
    });
  });
});
