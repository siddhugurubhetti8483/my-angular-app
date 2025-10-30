import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, Validators, FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { debounceTime, distinctUntilChanged, first, map, Observable, OperatorFunction } from 'rxjs';
import { ProjectService } from 'src/app/shared/services/project/project.service';
import { formatDate } from '@angular/common';
import { Router } from "@angular/router";
import { AccountService } from 'src/app/shared/services/account/account.service';
import { CustomeDateValidators } from 'src/app/shared/model/date-validation';
import { APP_CONSTANTS } from 'src/app/shared/constants';
import { ToastrService } from 'ngx-toastr';
import { CustomCurrentDateValidators, DescriptionValidator } from 'src/app/shared/model/project-date-validation';
@Component({
  selector: 'app-add-edit-project',
  templateUrl: './add-edit-project.component.html',
  styleUrls: ['./add-edit-project.component.css']
})
export class AddEditProjectComponent implements OnInit {
  projectsData: any;
  alert: boolean = false;
  submitted: boolean = false;
  id: number = 0;
  employeeId: number = 0;
  statusDetails: any = [];
  isAddMode!: boolean;
  accountDetails: any = [];
  selectedEmployee: any = '';
  selectedPractice: any = '';
  selectedAccount: any = '';
  selectedCostingType: any = '';
  selectedStatus: any = '';
  practiceDetails: any = [];
  costingDetails: any = [];
  StartDate: any = '';
  EndDate: any = '';
  isDateValidate: boolean = false
  employeeDetails: any = [];
  projectData: any = {}
  projectManagerId: any = ''
  employeeList: any = []
  toastrService: any;
  message: any;
  selectedValue=0;
  constructor(
    private projectService: ProjectService,
    private toastr: ToastrService,
    private accountService: AccountService,
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private router: Router
  ) {
    this.id = this.route.snapshot.params['id'];
    this.accountService.getAccountDetails().subscribe((accountData: any) => {
      this.accountDetails = accountData;
    })
    this.projectService.getPracticeDetails().subscribe((practiceData: any) => {
      this.practiceDetails = [];
      this.practiceDetails = practiceData
    })
    this.projectService.getProjectCostingDetails().subscribe((costingData: any) => {
      this.costingDetails = costingData.data;
    })
    this.projectService.getProjectStatusDetails().subscribe((statusData: any) => {
      this.statusDetails = statusData.data;
    })
    if (this.employeeDetails.length === 0) {
      this.projectService.getEmployeeDetails().subscribe((employeeData: any) => {
        this.employeeDetails = [];
        this.employeeDetails = employeeData
        localStorage.setItem("employeeData ", JSON.stringify(employeeData))
      })
    }
    this.isAddMode = !this.id;
    if (this.isAddMode === false) {
      this.projectService.getProjectById(this.id)
        .pipe(first())
        .subscribe(res => {
          this.projectData = res
          if (this.projectData != null) {
            this.employeeList = localStorage.getItem('employeeData ')
            this.employeeList = JSON.parse(this.employeeList)
            let ProjectManager = this.employeeList.find((item: any) => {
              return item.EmployeeId == this.projectData.ProjectManagerId;
            })
            if (ProjectManager != null) {
              this.projectsForm.patchValue({ ProjectManagerId: ProjectManager.EmployeeId });
            }
            this.projectsForm.patchValue({ ProjectId: this.projectData.ProjectId })
            this.projectsForm.patchValue({ ProjectName: this.projectData.ProjectName })
            this.projectsForm.patchValue({ AccountId: this.projectData.AccountId })
            this.projectsForm.patchValue({ PracticeId: this.projectData.PracticeId })
            this.projectsForm.patchValue({ StartDate: formatDate(new Date(this.projectData.StartDate), 'yyyy-MM-dd', 'en-US') })
            this.projectsForm.patchValue({ EndDate: formatDate(new Date(this.projectData.EndDate), 'yyyy-MM-dd', 'en-US') })
            this.projectsForm.patchValue({ ProjectCostingTypeId: this.projectData.ProjectCostingTypeId })
            this.projectsForm.patchValue({ ProjectStatusId: this.projectData.ProjectStatusId })
            this.projectsForm.patchValue({ Description: this.projectData.Description })
          }
        });
    }
  }
  projectsForm = this.fb.group({
    StartDate: new FormControl('', [Validators.required]),
    EndDate: new FormControl('', [Validators.required]),
    AccountId: new FormControl(APP_CONSTANTS.defaultNumber, [Validators.required]),
    ProjectId: new FormControl(null),
    PracticeId: new FormControl(APP_CONSTANTS.defaultNumber, [Validators.required]),
    ProjectName: new FormControl('', [Validators.required, Validators.pattern(/^[a-zA-Z-&. ]*$/)]),
    Description: new FormControl('', [Validators.maxLength(10000)]),
    ProjectStatusId: new FormControl(APP_CONSTANTS.defaultNumber, [Validators.required]),
    ProjectCostingTypeId: new FormControl(APP_CONSTANTS.defaultNumber, [Validators.required]),
    ProjectManagerId: new FormControl(APP_CONSTANTS.defaultNumber, [Validators.required]),
    Ids: [[0]]
  }, {
    validator: [
      CustomeDateValidators.fromToDate('StartDate', 'EndDate', 'dateError'),
      CustomCurrentDateValidators.currentDateValidation('EndDate', 'ProjectStatusId', 'currentDateError', 'futureDateError'),
      DescriptionValidator.descriptionValidateLength('Description', 'DecriptionValidator'),
    ]
  })
  ngOnInit(): void {
    if(localStorage.getItem("SelectedAccount")) {
    this.projectsForm.patchValue({ AccountId: localStorage.getItem("SelectedAccount") });
    }
  }
  onManagerChanged(e: any) {
    for (let i = 0; i < this.employeeDetails.length; i++) {
      if (this.employeeDetails[i].fullName === e.target.value) {
        this.selectedEmployee = this.employeeDetails[i];
        this.projectManagerId = this.employeeDetails[i].EmployeeId
      }
    }
  }
  get f(): { [key: string]: AbstractControl } {
    return this.projectsForm.controls;
  }
  onSubmit(): void {
    window.scrollTo(0, 0);
    this.submitted = true;
    let selectedCostingType = this.costingDetails.filter((ele: any) => {
      if (ele.ProjectCostingTypeId === +this.projectsForm.controls['ProjectCostingTypeId'].value) {
        return ele;
      }
      return;
    });
    let selectedEmployee = this.employeeDetails.filter((ele: any) => {
      if (ele.EmployeeId === +this.projectsForm.controls['ProjectManagerId'].value) {
        return ele;
      }
      return;
    });
    let selectedAccount = this.accountDetails.filter((ele: any) => {
      if (ele.AccountId === +this.projectsForm.controls['AccountId'].value) {
        return ele;
      }
      return;
    });
    let selectedPractice = this.practiceDetails.filter((ele: any) => {
      if (ele.PracticeId === +this.projectsForm.controls['PracticeId'].value) {
        return ele;
      }
      return;
    });
    let selectedStatus = this.statusDetails.filter((ele: any) => {
      if (ele.StatusId === +this.projectsForm.controls['ProjectStatusId'].value) {
        return ele;
      }
      return;
    });
    if (this.projectsForm.invalid) {
      return;
    }
    const projectForm = this.projectsForm.controls;
    if (projectForm['AccountId']?.value === 0) {
      this.projectsForm.patchValue({
        AccountId: null
      });
    }
    if (this.isAddMode) {
      this.createProject();
    }
    else{
      this.updateProject();
    }
  }
  createProject() {
    this.projectsForm.patchValue({ ProjectId: "0" });
    this.projectService.
      addProject(this.projectsForm.value)
      .subscribe((data: any) => {
        if (data.statusCode == 200) {
          this.projectData = data;
          this.toastr.success('Success!', 'Record Added Successfully!');
          this.onSuccess();
        }
        else {
          this.toastr.error(data.message);
        }
      },
        (error => {
          this.toastr.error(error.error.message);
        }));
  }
  updateProject() {
    this.projectService.
      editProject(this.id, this.projectsForm.value).subscribe((data: any) => {
        if (data.statusCode == 200) {
          this.toastr.success('Success! Project Updated Sucessfully!');
          this.onSuccess();
        } else {
          this.toastr.error(data.message);
        }
      },
        (error => {
          this.toastr.error(error.error.Message);
        }));
  }

  public onSuccess() {
    setTimeout(() => {
      this.router.navigate(['/list-projects']);
    }, 3000)
  }

  Space(event: any) {
    if (event.target.selectionStart === 0 && event.code === "Space") {
      event.preventDefault();
    }
  }
}
