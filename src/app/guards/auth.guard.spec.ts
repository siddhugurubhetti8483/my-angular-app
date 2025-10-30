import { HttpClientTestingModule } from '@angular/common/http/testing';
import { getTestBed, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { LoginService } from '../shared/services/login/login.service';
import { AuthGuard } from './auth.guard';

describe('AuthGuard', () => {
  let injector: TestBed;
  let authService: LoginService;
  let guard: AuthGuard;
  let routeMock: any = { snapshot: {} };
  let routeStateMock: any = { snapshot: {}, url: '/cookies' };
  let routerMock = { navigate: jasmine.createSpy('navigate') };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [AuthGuard, { provide: Router, useValue: routerMock }],
      imports: [HttpClientTestingModule],
    });
    injector = getTestBed();
    authService = injector.get(LoginService);
    guard = injector.get(AuthGuard);

    it('should redirect an unauthenticated user to the login route', () => {
      expect(guard.canActivate(routeMock, routeStateMock)).toEqual(false);
      expect(routerMock.navigate).toHaveBeenCalledWith(['/login']);
    });
    it('should allow the authenticated user to access app', () => {
      expect(authService.isLoggedIn).toBeTruthy;
      expect(guard.canActivate(routeMock, routeStateMock)).toEqual(true);
    });
  });
});
