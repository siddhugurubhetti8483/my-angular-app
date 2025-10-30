import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import {
  FormControl,
  FormGroup,
  Validators,
  FormBuilder,
} from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import {
  HttpClient,
  HttpErrorResponse,
  HttpHeaders,
} from '@angular/common/http';
import { AuthenticatedResponse } from 'src/app/_interfaces/AuthenticatedResponse';
import { LoginModel } from 'src/app/_interfaces/login.model';
import { Observable, of } from 'rxjs';
import { catchError, first } from 'rxjs/operators';

import { LoginService } from 'src/app/shared/services/login/login.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  userData$: any;
  dataFromAzureProtectedApi$: any;
  isAuthenticated = false;
  returnUrl!: string;
  submitted = false;
  displayInfo = false;
  constructor(
    private authservice: LoginService,
    private httpClient: HttpClient,
    private router: Router,
    private formBuilder: FormBuilder,
    private toastr: ToastrService,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    // this.userData$ = this.authservice.userData;
    // this.authservice.signedIn.subscribe(({ isAuthenticated }) => {
    //   this.isAuthenticated = isAuthenticated;
    // });
    this.loginForm = this.formBuilder.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
    });

    // console.log(this.loginForm);
    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/';
  }
  get f() {
    return this.loginForm.controls;
  }
  login() {
    //this.authservice.signIn();
    //this.router.navigate(['/dashboard']);
    this.submitted = true;

    if (this.loginForm.invalid) {
      return;
    }

    this.authservice
      .signIn(this.f['username'].value, this.f['password'].value)
      .pipe(first())
      .subscribe((data) => {
        if (data.Success === true) {
          this.toastr.success('Success!', 'Login Successfully!');
          this.router.navigate(['/dashboard']);
        }
        if (data.Success === false) {
          this.toastr.error('Error!', 'Invalid Credentials');
        }
      });
  }
  refreshSession() {
    this.authservice
      .forceRefreshSession()
      .subscribe((result) => console.log(result));
  }
  logout() {
    //this.authservice.signOut();
  }

  showInformation() {
    this.displayInfo = true;
  }
}
