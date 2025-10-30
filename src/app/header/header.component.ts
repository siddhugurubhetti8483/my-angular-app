import { Component, OnInit } from '@angular/core';
import { LoginService } from '../shared/services/login/login.service';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { FormBuilder } from '@angular/forms';
import { EmployeeService } from '../shared/services/employee/employee.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
})
export class HeaderComponent implements OnInit {
  firstname = localStorage.getItem('userFirstname');
  lastname = localStorage.getItem('userLastname');

  constructor(private loginservice: LoginService,
    private employee: EmployeeService,
    private httpClient: HttpClient,
    private router: Router,
    private formBuilder: FormBuilder,
    private toastr: ToastrService,
    private route: ActivatedRoute,
    ) {}

  ngOnInit() {
  
  }

  logout() {
    this.loginservice.signOut();
    this.loginservice.forceRefreshSession();
  }
  changepwd()
  {
    this.router.navigate(['/pwd-change']);
  }
}
