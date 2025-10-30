// import { Injectable } from '@angular/core';
// import { ActivatedRouteSnapshot, CanActivate, RouterStateSnapshot, UrlTree } from '@angular/router';
// import { Observable } from 'rxjs';

// @Injectable({
//   providedIn: 'root'
// })

// export class RoleGuard implements CanActivate {
//   userRole: any;
//   constructor() {}

//   canActivate(
//   next: ActivatedRouteSnapshot,
//   state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
//   return this.isAuthorized(next);
//   }

//   private isAuthorized(next: ActivatedRouteSnapshot):boolean{
//     const expectedRoles = next.data['role'];
//     if(localStorage.getItem('role') === "null")
//       {
//          this.userRole = "Employee";
//       }
//       else{
//          this.userRole = localStorage.getItem('role');
//       }
//     const isRolePresent = expectedRoles.find((role:any)=>role == this.userRole);
//     if(isRolePresent != undefined)
//     {
//       return true;
//     }
//     else
//     {
//       return false;
//     }
//   }

// }

import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot } from '@angular/router';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class RoleGuard implements CanActivate {
  canActivate(route: ActivatedRouteSnapshot): Observable<boolean> {
    return of(true); // Always allow access regardless of roles
  }
}
