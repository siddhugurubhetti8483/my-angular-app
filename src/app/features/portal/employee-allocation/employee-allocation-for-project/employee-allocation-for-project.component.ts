import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { APP_CONSTANTS } from 'src/app/shared/constants';
import { CustomeDateValidators } from 'src/app/shared/model/date-validation';
import { CustomCurrentDateValidators } from 'src/app/shared/model/project-date-validation';
import { EmployeeAllocationForProjectService } from 'src/app/shared/services/employee-allocation-for-project/employee-allocation-for-project.service';

@Component({
  selector: 'app-employee-allocation-for-project',
  templateUrl: './employee-allocation-for-project.component.html',
  styleUrls: ['./employee-allocation-for-project.component.css'],
})
export class EmployeeAllocationForProjectComponent implements OnInit {
  public EmployeeAllocationForProject: any = [];
  public employeeproject: any;
  reverse: any;
  key: any;

  @ViewChild('scrollMe') private myScrollContainer: any;
  employeeAllocationForm!: FormGroup;
  employeeAllocationDetailsList: any;
  SubmittedData: any;
  empData: any;
  prData: any;
  searchText: any;
  page: number = 1;
  startDate: any;
  endDate: any
  count: number = 0;
  tableSize: number = 10;
  totalAccount: number = 0;
  tableSizes: any = [10, 20, 50, 100];
  hoveredIndex: any;
  showMenu: boolean = false;
  allcheck: boolean = false;
  projectDetails: any;
  keyword = 'name';
  allocateIndex: any;
  projectAllocationData: any;
  ProjectName: any;
  message: any;
  alert: any;
  percentagedata: any;
  perCount: number = 0;
  percount: any;
  formModal: any;
  ReportingManagerId: any;
  rowData: any = [];
  activeProjects: any = [];
  public selectedElements: any = [];
  empdata: any[] = [];
  allocatedEmployeesList: any[] = [];
  employeeData: any;
  countb: number = 0;
  btnshw: boolean = false;
  projectId1: any = 0;
  service: any;
  submitted: any;
  responseData: any;
  EmployeeAllocationForProjectService: any;
  allocationValue: any;
  responsedata: any;
  EnterAllocation: number = 0;
  employeeallocationforprojectservice: any;
  utlizedValue: number = 0;
  UtilizationPercentage: Number = 0;
  AvailablePercentage: Number = 0;
  isButtonDisabled: boolean = true;

  constructor(
    private route: Router,
    public formBuilder: FormBuilder,
    public employeeAllocationDetails: EmployeeAllocationForProjectService,
    private toastr: ToastrService,
    private router: ActivatedRoute
  ) {
    this.initializeAllocationDetailsForm();
  }

  ngOnInit(): void {
    this.initializeAllocationDetailsForm();

    this.fetchGetData();
    if (history.state.data) {
      this.projectId1 = history.state.data.projectId;
      this.getallocatedemployee(parseInt(this.projectId1));
    }
    this.availableEmployee();
  }

  public initializeAllocationDetailsForm(): void {
    this.employeeAllocationForm = this.formBuilder.group({
      EmployeeId: [APP_CONSTANTS.defaultNumber],
      ProjectName: [APP_CONSTANTS.emptyString],
      AccountName: [APP_CONSTANTS.emptyString],
      FullName: [APP_CONSTANTS.emptyString],
      UtilPer: [APP_CONSTANTS.defaultNumber],
      UtilizationPercentage: [
        Validators.required,
        Validators.pattern('/^\d{2}$/g')],
      AvailablePercentage: [
        Validators.required,
        Validators.pattern('/^\d{2}$/g')],
      ProjectId: [APP_CONSTANTS.defaultNumber],
      EmployeeCount: [APP_CONSTANTS.defaultNumber],
      Gender: [APP_CONSTANTS.emptyString],
      Practice: [APP_CONSTANTS.emptyString],
      Designation: [APP_CONSTANTS.emptyString],
      projectStatus: [APP_CONSTANTS.emptyString],

      StartDate: [APP_CONSTANTS.emptyString],

      EndDate: [APP_CONSTANTS.emptyString],
      validator: [CustomeDateValidators.fromToDate('StartDate', 'EndDate', 'dateError')],
      OverallExperience: [APP_CONSTANTS.defaultNumber],
      Billable: [APP_CONSTANTS.false],
      Type: [APP_CONSTANTS.emptyString],
      Description: [APP_CONSTANTS.emptyString],
      ReportingManagerId: [APP_CONSTANTS.defaultNumber],
      SubPracticeId: [APP_CONSTANTS.defaultNumber],
      RevisedLocationId: [APP_CONSTANTS.defaultNumber],
      EmployeeCode: [APP_CONSTANTS.defaultNumber],
      OfficialEmail: [APP_CONSTANTS.emptyString],

    });

  }
  ProjectDropdownChange(event: any) {
    if(this.projectId1)
    {
      this.isButtonDisabled = false;
    }
    else{
      this.isButtonDisabled = true;
    }
    this.getallocatedemployee(parseInt(event.target.value));
  }

  public fetchGetData(): void {
    let resp = this.employeeAllocationDetails.getAllocationDetails().subscribe({
      next: (res: any) => {
        if (res.statusCode == 200) {
          this.activeProjects = res.data;
        }
      },
      error: (err: any) => { },
    });
  }

  public addToSelectedElements(element: any, event: any) {
    if (event) {
      this.checkAndAddElement(element);
      this.countb++;
    } else {
      this.checkAndRemoveElement(element);
      this.countb--;
    }
  }
  public checkAndAddElement(element: any): void {
    let obj = {
      ProjectId: this.projectId1,
      EmployeeId: element.EmployeeId,
      EmployeeName: '',
      Gender: '',
      ContactNumber: '',
      OfficialEmail: '',
      EmployeeCode: '',
      StartDate: '',
      EndDate: '',
      Type: '',
      UtilizationPercentage: element.AvailablePercentage,
      Billable: '',
      IsBillable: '',
      RevisedLocationId: '',
      ReportingManagerId: '',
      SubPracticeId: '',

      IsActive: true,
      IsDeleted: false,

    };
    if (this.projectId1 > 0) {
      this.selectedElements.push(obj);
    }
  }
  public checkAndRemoveElement(element: any): void {
    const filteredArray = this.selectedElements.filter((object: any) => {
      return object.EmployeeId !== element.EmployeeId;
    });
    this.selectedElements = filteredArray;
  }
  isNullOrEmpty = (str: string | any[]) => {
    return !str || 0 === str.length;
  };

  menu() {
    this.showMenu = true;
  }

  public availableEmployee(): void {
    this.employeeAllocationDetails.getAvailableEmployee().subscribe({
      next: (res: any) => {
        this.empdata = res.data;
      },
      error: (err: any) => { },
    });
  }
  public removerow(id: number) {

    let delObj = this.allocatedEmployeesList.find(
      (x: any) => x.EmployeeId == id
    );
    this.allocatedEmployeesList = this.allocatedEmployeesList.filter(
      (x: any) => x.EmployeeId !== id
    );

    this.empdata.push(delObj);
  }

  public getallocatedemployee(projectId: number): void {
    this.employeeAllocationDetails.getAllocatedEmployee(projectId).subscribe({
      next: (res: any) => {
        this.allocatedEmployeesList = res;
      },
      error: (err: any) => { },
    });
  }

  itemcount(): any {
    if (this.page > 1) {
      let f = this.page * 10 - 9;
      let l = this.page * 10;
      return f + '-' + l;
    } else {
      return '01-10';
    }
  }

  reloadComponent() {
    this.route.routeReuseStrategy.shouldReuseRoute = () => false;
    this.route.onSameUrlNavigation = 'reload';
    this.route.navigate(['/app-employee-allocation-for-project']);
  }
  sort(key: any) {
    this.key = key;
    this.reverse = !this.reverse;
  }
  public sorts(key: any) {
    this.key = key;
    this.reverse = !this.reverse;
  }
  public employeeForm() { }
  checkAllCheckBox(ev: any) {
    if (this.allcheck) {
      this.btnshw = false;
      this.countb = 0;
      this.allcheck = false;
      this.employeeData.forEach(
        (x: { checked: any }) => (x.checked = ev.target.checked)
      );
    } else {
      this.allcheck = true;
      this.countb = this.employeeData.length;
      this.btnshw = true;
      this.employeeData.forEach(
        (x: { checked: any }) => (x.checked = ev.target.checked)
      );
    }
  }
  exportexcel() { }
  onTableDataChange(event: any) {
    this.page = event;
  }

  closemenu() {
    this.showMenu = false;
  }
  isAllCheckBoxChecked() {
    if (!this.isNullOrEmpty) {
      return this.EmployeeAllocationForProject.every(
        (p: { checked: any }) => p.checked
      );
    }
  }

  public individualAllocation(id: number) {
    let individualObj = this.empdata.find((x: any) => x.EmployeeId == id);
    this.empdata = this.empdata.filter((x: any) => x.EmployeeId !== id);
    if (this.projectId1 > 0) {
      if (!this.allocatedEmployeesList.some(x => x.EmployeeId === id))
        this.allocatedEmployeesList.push(individualObj);
    }
  }
  public SubmitAllocation(allocatedEmployeesList: any[]): void {

    let reqbody: any = [];
    allocatedEmployeesList.forEach((id: any) => {
      let reqObj = {
        ProjectAllocationId: this.activeProjects.find(
          (x: any) => x.ProjectId == this.projectId1
        ).ProjectAllocationId,
        EmployeeId: id.EmployeeId,
        ProjectId: this.projectId1,
        IsBillable: true,
        StartDate: id.StartDate,
        EndDate: id.EndDate,
        UtilizationPercentage: id.UtilizationPercentage,
        Billable: true,
        IsActive: true,
        IsDeleted: false,
        CreatedBy: id.EmployeeId,
        ModifiedBy: id.employeeId,
      };
      reqbody.push(reqObj);
    });
    this.employeeAllocationDetails
      .postAddSubmit(reqbody)
      .subscribe((data: any) => {
        this.SubmittedData = data;

        if (this.SubmittedData.statusCode == 200) {
          this.toastr.success('success ! data added sucessfully!');
          this.availableEmployee();
          this.fetchGetData();
          this.reloadComponent();
        }
        else {
          this.toastr.error('Something went worng');
          this.reloadComponent();
        }
      });
  }
  util(e: any, employeeId: any) {
    this.utlizedValue = parseInt(e.target.value);
    for (let i = 0; i < this.allocatedEmployeesList.length; i++) {
      if (this.allocatedEmployeesList[i].EmployeeId == employeeId) {
        if (this.allocatedEmployeesList[i].AvailablePercentage < this.utlizedValue) {
          break;
        }
        this.allocatedEmployeesList[i].UtilizationPercentage = this.utlizedValue;
        this.allocatedEmployeesList[i].AvailablePercentage = 100 - this.utlizedValue;
      }
    }
  }

  isDelete(data: any) {
    if (data == true) return 'Active';
    else return 'Inactive';
  }

  onInput(event: any) {
    const input = event.target.value;
    event.target.value = input.replace(/[^0-9]*/g, '');
  }
}
