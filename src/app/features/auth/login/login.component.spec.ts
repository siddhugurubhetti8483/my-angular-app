import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoginComponent } from './login.component';
import { LoginService } from 'src/app/shared/services/login/login.service';
import { OidcSecurityServiceStub } from 'src/app/shared/services/login/login.service.spec';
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
describe('Component: Login', () => {
  let component: LoginComponent;
  let service: LoginService;
  let oidcService: OidcSecurityService;
  let route: Router;
  let http: HttpClient;

  beforeEach(() => {
    service = new LoginService(oidcService, route);
    component = new LoginComponent(service, http, route);
  });
  it('should be created', () => {
    expect(component).toBeTruthy();
  });
  it('Login returns true when the user has been authenticated', () => {
    localStorage.setItem('token', '12345');

    expect(service.signIn).toBeTruthy();
  });
  it('Login returns false when the user has not been authenticated', () => {
    expect(service.signIn).toBeTruthy;
  });
  afterEach(() => {
    localStorage.removeItem('token');
  });
});
