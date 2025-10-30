import { Component, OnInit } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { first } from 'rxjs/operators';
import { formatDate } from '@angular/common';
import { EmployeeService } from 'src/app/shared/services/employee/employee.service';
import { ToastrService } from 'ngx-toastr';
import { ProjectService } from 'src/app/shared/services/project/project.service';

@Component({
  selector: 'app-add-edit-employee',
  templateUrl: './add-edit-employee.component.html',
  styleUrls: ['./add-edit-employee.component.css']
})
export class AddEditEmployeeComponent implements OnInit {
  employeesForm!: FormGroup;
  employeesData: any;
  alert: boolean = false;
  submitted: boolean = false;
  id: number = 0;
  isAddMode!: boolean;
  age1: string = '';
  message: any;
  accountDetails: any;
  employeeTypeDeatils: any;
  skillDetails: any;
  revisedLocationDetails: any;
  EmployeeDetails: any;
  ManagerDetails: any;
  subPracticeDetails: any;
  checkboxValue: boolean = false;
  getresu: any;
  isDateValidate: boolean = false;
  constructor(
    private service: EmployeeService,
    private route: ActivatedRoute,
    private formBuilder: FormBuilder,
    private toastr: ToastrService,
    private projectService: ProjectService,
    private router: Router
  ) {

  }

  ngOnInit(): void {


    this.id = this.route.snapshot.params['id'];
    this.isAddMode = !this.id;
    this.employeesForm = this.formBuilder.group({
      FirstName: ['', [Validators.required, Validators.pattern(/^[A-Za-z]+$/), Validators.maxLength(20)]],
      MiddleName: ['', [Validators.pattern(/^[A-Za-z]+$/), Validators.maxLength(20)]],
      LastName: ['', [Validators.required, Validators.pattern(/^[A-Za-z]+$/), Validators.maxLength(20)]],
      OfficeEmailAddress: ['', [Validators.required, Validators.pattern('[a-zA-Z0-9-._]+@[a-zA-Z-._]+[.][a-zA-Z]{2,3}')]],
      DateofJoining: ['', Validators.required],
      EmployeeTypeId: [null, Validators.required],
      RevisedLocationId: [null, Validators.required],
      Designation: ['', [Validators.required, Validators.maxLength(50), Validators.pattern('[a-zA-Z\\s]+') ]],
      TotalExperience: ['', [Validators.required, Validators.pattern(/^\d+(\.\d{1,2})?$/), Validators.max(99.99)]],
      L1ManagerName: [null, Validators.required],
      EmployeeCode: ['', [Validators.required, Validators.pattern('^[a-zA-Z0-9][a-zA-Z0-9-_. ]*')]],
      SubPracticeId: [null, Validators.required],
      IsEngineering: [false],
      IsNextAssignmentIdentified: [false],
      NextAssignmentName: ['', Validators.pattern('^[a-zA-Z0-9][a-zA-Z0-9&. ]*')],
      NextAssignmentStartDate: [null],
      DateofMarriage: [null],
      EmploymentStatus: [true, Validators.required],
    });
    if (!this.isAddMode) {
      this.service.getEmployeeById(this.id)
        .subscribe((response: any) => {
          //console.log("dfdfd", response)
          setTimeout(() => {
            this.employeesForm.patchValue(response);
            const date = new Date(response?.DateofJoining);
            const transformedDate = date.toISOString().split('T')[0];

            this.employeesForm.get('DateofJoining')?.setValue(transformedDate);
          }, 100);
          // console.log("transformedDate",transformedDate)

          //   this.employeesForm.patchValue({

          //     DateofJoining: new Date(transformedDate),
          //     // other form control values from the response object
          //   });
          // if (this.employeesForm.controls['IsNextAssignmentIdentified'].value) {
          //   this.checkboxValue = true;
          // }

          // if (this.employeesForm.controls['DateofBirth'].value) {
          //   this.employeesForm.controls['DateofBirth'].patchValue
          //     (formatDate(this.employeesForm.controls['DateofBirth'].value, 'yyyy-MM-dd', 'en'));
          // }
          // if (this.employeesForm.controls['DateofJoining'].value) {
          //   this.employeesForm.controls['DateofJoining'].patchValue
          //     (formatDate(this.employeesForm.controls['DateofJoining'].value, 'yyyy-MM-dd', 'en'));
          // }
          // if (this.employeesForm.controls['RelievingDate'].value) {
          //   this.employeesForm.controls['RelievingDate'].patchValue
          //     (formatDate(this.employeesForm.controls['RelievingDate'].value, 'yyyy-MM-dd', 'en'));
          // }
          // if (this.employeesForm.controls['NextAssignmentStartDate'].value) {
          //   this.employeesForm.controls['NextAssignmentStartDate'].patchValue
          //     (formatDate(this.employeesForm.controls['NextAssignmentStartDate'].value, 'yyyy-MM-dd', 'en'));
          // }
        });
       
    }
    const dateOfJoiningControl = this.employeesForm.get('DateofJoining');
    if (dateOfJoiningControl) {
      dateOfJoiningControl.valueChanges.subscribe(() => {
        this.calculateTotalExperience();
      });
    }
    this.service.getEmployeeType().subscribe((employeeTypeData: any) => {
      if (employeeTypeData.statusCode == 200) {
        this.employeeTypeDeatils = employeeTypeData.data;
      }

    });

    this.service.getSkills().subscribe((skillData: any) => {
      this.skillDetails = skillData.data
    });

    this.service.getLocations().subscribe((locationData: any) => {
      this.revisedLocationDetails = locationData.data
    });

    this.service.getEmployees().subscribe((employeeData: any) => {
      this.EmployeeDetails = employeeData
    });

    this.service.getManagers().subscribe((employeeData: any) => {
      this.ManagerDetails = employeeData
    });

    this.service.getSubPractices().subscribe((subPracticeData: any) => {
      this.subPracticeDetails = subPracticeData.data
    });
    this.generateEmployeeCode()
  }
  calculateTotalExperience(): void {
    if (this.employeesForm.value.DateofJoining) {
      const currentDate = new Date();
      const joinDate = new Date(this.employeesForm.value.DateofJoining);
      
      const yearsDiff = currentDate.getFullYear() - joinDate.getFullYear();
      const monthsDiff = currentDate.getMonth() - joinDate.getMonth();
      
      const totalExperienceInMonths = yearsDiff * 12 + monthsDiff;
      const years = Math.floor(totalExperienceInMonths / 12);
      const months = totalExperienceInMonths % 12;
      
      const formattedExperience = `${years}.${months}`;
      
      this.employeesForm.patchValue({ TotalExperience: formattedExperience });
    } else {
      this.employeesForm.patchValue({ TotalExperience: '' }); // Clear if DateofJoining is empty
    }
  }
  
  get f(): { [key: string]: AbstractControl } {
    return this.employeesForm.controls;
  }
  getCurrentDate(): string {
    const currentDate = new Date();
    const year = currentDate.getFullYear();
    const month = (currentDate.getMonth() + 1).toString().padStart(2, '0');
    const day = currentDate.getDate().toString().padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  generateEmployeeCode() {
    if (this.isAddMode) {
      var lastSequentialNumber = 0;
      this.projectService.getLastSequense().subscribe((res: any) => {
        lastSequentialNumber = res;
        console.log("res",res)
        lastSequentialNumber++; // Increment the sequential number
        // Implement your logic to generate the employee code here
        // Assuming the code should start with 'NVS' and have a sequential number
        const prefix = 'NVS';
        const numberOfZerosToAdd = 5 - lastSequentialNumber.toString().length;
        const sequentialNumber = '0'.repeat(numberOfZerosToAdd) + lastSequentialNumber.toString();
        console.log("sequentialNumber"), sequentialNumber
        this.getresu = prefix + sequentialNumber;
        console.log("IF", this.getresu);
        this.employeesForm.get('EmployeeCode')?.setValue(this.getresu);
      })
    }
    else {
      this.getresu = '';
        return this.getresu;
      console.log("Else", this.getresu)
    }

  }

  onSubmit(): void {
    console.log("this.isAddMode",this.isAddMode)
    this.submitted = true;
    if (this.employeesForm.invalid) {
      return;
    }
    if (this.isAddMode) {
      this.createEmployee();
    } else {
      this.updateEmployee();
    }
  }

  createEmployee() {
    console.log("createEmployee",this.employeesForm.value)
    this.service
      .addEmployee(this.employeesForm.value)
      .subscribe((data) => {
        this.employeesData = data;
        this.toastr.success('Success!', 'Record Added Successfully!');
        this.onSuccess();
      }, (error => {
        this.toastr.error('Error!', error.error.Message);
      }));
    window.scroll(0, 0);
  }

  updateEmployee() {
    this.service
      .editEmployee(this.id, this.employeesForm.value)
      .subscribe((data) => {
        this.employeesData = data;
        this.toastr.success('Success!', 'Record Updated Successfully!');
        this.onSuccess();
      }, (error => {
        this.toastr.error('Error!', error.error.Message);
      }));
    window.scroll(0, 0);
  }

  public onSuccess() {
    setTimeout(() => {
      this.router.navigate(['/list-employee']);
    }, 3000)

  }

  checked(check: any) {
    check = this.employeesForm.controls['IsNextAssignmentIdentified'].value;
    if (check == true) {
      this.checkboxValue = true;
    } else {
      this.checkboxValue = false;
    }
  }

  validateDateOnChange() {
    var dob = this.employeesForm.controls['DateofBirth'].value;
    var dateToday = formatDate(new Date(), 'yyyy-MM-dd', 'en');
    if (dob >= dateToday && dateToday != '') {
      this.isDateValidate = true;
    }
    else {
      this.isDateValidate = false;
    }
  }

}
