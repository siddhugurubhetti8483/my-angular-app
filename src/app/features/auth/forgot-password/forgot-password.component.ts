import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.css']
})
export class ForgotPasswordComponent implements OnInit {

  loginUsername: string = "demo@newvision-software.com";
  newPassword: string = "test@123";
  confirmPassword: string = "";
  currentShow: boolean = false;
  reShow: boolean = false;

  constructor(private router: Router) { }

  ngOnInit(): void {
  }

  currentPassword() {
    this.currentShow = !this.currentShow;
  }

  rePassword() {
    this.reShow = !this.reShow;
  }

  forgotButton() {
    this.router.navigate(['/login']);
  }
}
