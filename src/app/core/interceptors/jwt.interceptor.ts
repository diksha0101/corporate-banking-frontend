import { Injectable } from '@angular/core';
import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
  HttpEvent
} from '@angular/common/http';
import { Observable } from 'rxjs';
import { TokenService } from '../services/token.service';

@Injectable()
export class JwtInterceptor implements HttpInterceptor {

  constructor(private tokenService: TokenService) {}

  intercept(
    req: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {

    const token = this.tokenService.getToken();

    console.log('JWT Interceptor - Token exists:', !!token);
    console.log('JWT Interceptor - Request URL:', req.url);
    console.log('JWT Interceptor - Token:', token ? token.substring(0, 20) + '...' : 'null');

    if (token) {
      const authReq = req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      });
      console.log('JWT Interceptor - Added Authorization header');
      return next.handle(authReq);
    }

    console.log('JWT Interceptor - No token found, proceeding without auth header');
    return next.handle(req);
  }
}
