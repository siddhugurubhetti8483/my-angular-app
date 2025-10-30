import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
} from '@angular/common/http';
import { Injectable } from '@angular/core';
import { LoginService } from './shared/services/login/login.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  //private secureRoutes = ['https://localhost:7197', 'https://localhost:44390'];

  constructor() { }

  intercept(request: HttpRequest<any>, next: HttpHandler) {
    // if (!this.secureRoutes.find((x) => request.url.startsWith(x))) {
    //   return next.handle(request);
    // }
    //const token = this.authService.getToken;
    const localToken = localStorage.getItem('localstoragetoken');

    if (!localToken) {
      return next.handle(request);
    }

    //request = request.clone({headers: request.headers.set('Authorization','bearer'+localToken)});
    request = request.clone({ headers: request.headers.set('Authorization', 'bearer ' + localToken) });
    return next.handle(request);
  }
}
