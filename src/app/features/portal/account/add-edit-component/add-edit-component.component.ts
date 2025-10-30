import { Component, OnInit } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { first, max } from 'rxjs/operators';
import { AccountService } from 'src/app/shared/services/account/account.service';

@Component({
  selector: 'app-add-edit-component',
  templateUrl: './add-edit-component.component.html',
  styleUrls: ['./add-edit-component.component.css'],
})
export class AddEditComponentComponent implements OnInit {
  accountsForm!: FormGroup;
  accountsData: any;
  alert: boolean = false;
  submitted: boolean = false;
  id: number = 0;
  isAddMode!: boolean;
  countriesDetails: any;
  message: any;

  constructor(
    private service: AccountService,
    private route: ActivatedRoute,
    private formBuilder: FormBuilder,
    private toastr: ToastrService,
    private router:Router
  ) { }

  ngOnInit(): void {
    this.id = this.route.snapshot.params['id'];
    this.isAddMode = !this.id
    this.accountsForm = this.formBuilder.group({
      Name: ['', [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(20),
        Validators.pattern(/(?!^ )\w.*/)
      ]],
      POCName: ['', [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(20),
        Validators.pattern(/^[a-zA-Z][a-zA-Z ]*$/)
      ]],
      PocMobileNumber: ['', [
        Validators.required,
        Validators.pattern("^[0-9]*$")
      ]],

      POCEmail: ['', [Validators.required,
        Validators.pattern('[a-zA-Z0-9-._]+@[a-zA-Z-._]+[.][a-zA-Z]{2,3}')]],

      AccountLocation: ['', [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(100),
        Validators.pattern('^[a-zA-Z0-9-,. ]*$')
      ]],
      CountryId: [null, Validators.required],
      GstNumber: ['', [
        Validators.pattern('^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$')
      ]],
      PaymentTermsDuration: [null, [
        Validators.required,
        Validators.pattern('^[0-9]+$')
      ]],
      Description: ['', Validators.maxLength(100000)]
    });

    this.service.getCountries().subscribe((countriesData: any) => {
      this.countriesDetails = countriesData.data;
    });

    if (!this.isAddMode) {
      this.service.getAccountById(this.id)
        .pipe(first())
        .subscribe(response => this.accountsForm.patchValue(response));
    }
  }

  get f(): { [key: string]: AbstractControl } {
    return this.accountsForm.controls;
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.accountsForm.invalid) {
      return;
    }
    if (this.isAddMode) {
      this.createAccount();
    } else {
      this.updateAccount();
    }
  }

  createAccount() {
    this.accountsForm.value.PocMobileNumber = `${this.accountsForm.value.PocMobileNumber}`;
    this.service.addAccount(this.accountsForm.value)
      .subscribe((data) => {
        this.accountsData = data;
        this.toastr.success('Success!', 'Record Added Successfully!');
        this.onSuccess();
      }, (error => {
        this.toastr.error('Error!', error.error.Message);
      }));
  }

  updateAccount() {
    this.service
      .editAccount(this.id, this.accountsForm.value)
      .subscribe((data) => {
        this.accountsData = data;
        this.toastr.success('Success!', 'Record Updated Successfully!');
        this.onSuccess();
      }, (error => {
        this.toastr.error('Error!', error.error.Message);
      }));
  }

  public onSuccess() {
    setTimeout(() => {
      this.router.navigate(['/list-accounts']);
    }, 3000)
  }
}
