

import { FormGroup, FormControl, FormBuilder, Validators } from '@angular/forms';
import { OldPwdValidators } from 'src/app/features/auth/pwd-change/old-pwd.validator';
import { LoginService } from 'src/app/shared/services/login/login.service';
import { Component, OnInit } from '@angular/core';
import { Router ,ActivatedRoute} from '@angular/router';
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

@Component({
  selector: 'pwd-change',
  templateUrl: './pwd-change.component.html',
  styleUrls: ['./pwd-change.component.css']
})
export class PwdChangeComponent {
  userid = localStorage.getItem('username');
  changepwdForm!: FormGroup;
  userData$: any;
  dataFromAzureProtectedApi$: any;
  isAuthenticated = false;
  returnUrl!: string;
  submitted = false;
  constructor(
    private loginservice: LoginService,
    private httpClient: HttpClient,
    private router: Router,
    private formBuilder: FormBuilder,
    private toastr: ToastrService,
    private route: ActivatedRoute,
  ) { }

  ngOnInit() {
    // this.userData$ = this.authservice.userData;
    // this.authservice.signedIn.subscribe(({ isAuthenticated }) => {
    //   this.isAuthenticated = isAuthenticated;
    // });
    this.changepwdForm = this.formBuilder.group({
      oldpassword: ['', Validators.required],
      newpassword: ['', Validators.required],
      confirmpassword: ['', Validators.required]
  });
 
  }
  get f() { return this.changepwdForm.controls; }

  changepwd()
  {
    this.submitted = true;

    if (this.changepwdForm.invalid) {
      return;
    }
    
    if (this.f['newpassword'].value === this.f['confirmpassword'].value) {
      this.loginservice.changePwd(this.f['oldpassword'].value, this.f['newpassword'].value)
        .pipe(first())
        .subscribe(
          data => {
            if(data.statusCode===200)
            {
              this.toastr.success('Success!', 'Changed Password Successfully!');
              //this.router.navigate(['/dashboard']);
              this.loginservice.signOut()
            }
            else if(data.statusCode===400){
              this.toastr.error('Error!', 'Invalid Old Password');
            }         
          });
    }
    else {
      this.toastr.error('Error!', 'Password and Confirm Password must be match');
    }
  }
}
