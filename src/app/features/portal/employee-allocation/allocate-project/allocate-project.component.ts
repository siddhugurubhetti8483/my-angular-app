import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { EmployeeService } from 'src/app/shared/services/employee/employee.service';
import { ProjectService } from 'src/app/shared/services/project/project.service';
import { AllocateProjectService } from 'src/app/shared/services/employee-allocation/allocate-project.service';
import { FormArray, FormBuilder, FormGroup } from '@angular/forms';
import { APP_CONSTANTS } from '../../../../shared/constants';
import { ToastrService } from 'ngx-toastr';
declare var window: any;

@Component({
  selector: 'app-allocate-project',
  templateUrl: './allocate-project.component.html',
  styleUrls: ['./allocate-project.component.css'],
})
export class AllocateProjectComponent implements OnInit {
  @ViewChild('scrollMe') private myScrollContainer: any;
  employeeAllocationData: any;
  employeeForm: any;
  empData: any;
  prData: any;
  searchText: any;
  page: number = 1;
  count: number = 0;
  tableSize: number = 10;
  tableSizes: any = [10, 20, 50, 100];
  hoveredIndex: any;
  showMenu: boolean = false;
  allcheck: boolean = false;
  projectDetails: any;
  keyword = 'name';
  allocateIndex: any;
  projectAllocationData: any;
  message: any;
  alert: any;
  percentagedata: any;
  perCount: number = 0;
  percount: any;
  formModal: any;

  constructor(
    private EmployeeService: EmployeeService,
    private projectService: ProjectService,
    private allocateprojectservice: AllocateProjectService,
    private formBuilder: FormBuilder,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.initilizeEmployeeForm();
    this.fetchEmployeeAllocation();
    this.formModal = new window.bootstrap.Modal(
      document.getElementById('alertmodal')
    );

    this.projectDetails = this.projectService
      .getProjectDetails()
      .subscribe((report: any) => {
        this.projectDetails = report;
        console.log('pd', this.projectDetails);
      });
  }

  public initilizeEmployeeForm(): void {
    this.employeeForm = this.formBuilder.group({
      employees: this.formBuilder.array([]),
    });
  }

  fetchEmployeeAllocation(): void {
    let report = this.allocateprojectservice.getEmployeeAllocation();
    report.subscribe((report) => {
      if (report) {
        this.employeeAllocationData = report.filter(
          (item: any) => item.AllocationPercentage < 100
        );
        this.getEmployee();
      }
    });
  }

  public getEmployee() {
    const control = <FormArray>this.employeeForm.get('employees');
    for (const employee of this.employeeAllocationData) {
      const employeeGroup = this.formBuilder.group({
        allocationPercentage: employee.AllocationPercentage,
        allocationStatus: employee.AllocationStatus,
        employeeName: employee.EmployeeName,
        employeeId: employee.EmployeeId,
        startDate: employee.StartDate,
        endDate: employee.EndDate,
        isBillable: employee.IsBillable,
        isUtilized: employee.IsUtilized,
        projectId: employee.ProjectId,
        projectName: employee.ProjectName,
        remarks: employee.Remarks,
        modifiedBy: employee.ModifiedBy,
        createdBy: employee.CreatedBy,
        allocationId: employee.AllocationId,
        createdOn: employee.CreatedOn,
        modifiedOn: employee.ModifiedOn,
      });
      control.push(employeeGroup);
    }
  }

  public addEmployee(): void {
    const control = <FormArray>this.employeeForm.get('employees');
    control.push(this.initiatForm());
    setTimeout(() => {
      try {
        this.myScrollContainer.nativeElement.scrollTop =
          this.myScrollContainer.nativeElement.scrollHeight;
      } catch (err) {}
    });
  }

  initiatForm(): FormGroup {
    return this.formBuilder.group({
      allocationPercentage: [APP_CONSTANTS.defaultNumber],
      allocationStatus: [APP_CONSTANTS.emptyString],
      employeeName: [APP_CONSTANTS.emptyString],
      employeeId: [APP_CONSTANTS.defaultNumber],
      startDate: [APP_CONSTANTS.null],
      endDate: [APP_CONSTANTS.null],
      isBillable: [APP_CONSTANTS.false],
      isUtilized: [APP_CONSTANTS.false],
      projectId: [APP_CONSTANTS.defaultNumber],
      projectName: [APP_CONSTANTS.emptyString],
      createdOn: [APP_CONSTANTS.null],
      modifiedOn: [APP_CONSTANTS.null],
    });
  }
  checked(i: any) {
    console.log('my index', i);
    this.allocateIndex = i;
  }
  countc(c: any) {
    if (!c.checked) {
      c.checked = true;
    } else {
      c.checked = false;
    }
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
  onTableDataChange(event: any) {
    this.page = event;
    this.fetchEmployeeAllocation();
  }
  onTableSizeChange(event: any): void {
    this.tableSize = event.value;
    this.page = 1;
    this.fetchEmployeeAllocation();
  }
  checkAllCheckBox(ev: any) {
    if (this.allcheck) {
      this.allcheck = false;
      this.employeeForm
        .get('employees')
        .setValue(
          this.employeeForm.controls['employees'].value.map(
            (value: any) => true
          )
        );
    } else {
      this.allcheck = true;
      this.employeeAllocationData.forEach(
        (x: { checked: any }) => (x.checked = ev.target.checked)
      );
    }
  }
  isNullOrEmpty = (str: string | any[]) => {
    return !str || 0 === str.length;
  };
  isAllCheckBoxChecked() {
    if (!this.isNullOrEmpty) {
      return this.employeeAllocationData.every(
        (p: { checked: any }) => p.checked
      );
    }
  }
  onProjectChanged(event: any) {}

  allocate() {
    let percentageCount = this.allocateprojectservice
      .getEmployeeAllocation()
      .subscribe((result: any) => {
        if (result) {
          this.percentagedata = result.filter(
            (item: any) =>
              item.EmployeeId ==
              this.employeeForm.value.employees[this.allocateIndex].employeeId
          );
          console.log('percentageCount', this.percentagedata);
          for (let i = 0; i < this.percentagedata.length; i++) {
            this.perCount += this.percentagedata[i].AllocationPercentage;
            console.log('count', this.perCount);
          }
          if (
            this.perCount +
              this.employeeForm.value.employees[this.allocateIndex]
                .allocationPercentage >=
            100
          ) {
            this.formModal.show();
          } else {
            this.perCount = 0;
            let report1 = this.projectService.getProjectDetails();
            if (
              this.employeeForm.value.employees[this.allocateIndex].projectName
            ) {
              report1.subscribe((report1: any) => {
                this.prData = report1.filter(
                  (item: any) =>
                    item.ProjectName ==
                    this.employeeForm.value.employees[this.allocateIndex]
                      .projectName
                );
                console.log('data', this.prData);

                let formArray = this.employeeForm.controls[
                  'employees'
                ] as FormArray;
                let emp = new empAllocation();
                emp.allocationId =
                  this.employeeForm.value.employees[
                    this.allocateIndex
                  ].allocationId;
                emp.employeeId =
                  this.employeeForm.value.employees[
                    this.allocateIndex
                  ].employeeId;
                emp.projectId = this.prData[0].ProjectId;
                emp.allocationPercentage =
                  this.employeeForm.value.employees[
                    this.allocateIndex
                  ].allocationPercentage;
                emp.isBillable =
                  this.employeeForm.value.employees[
                    this.allocateIndex
                  ].isBillable;
                emp.isUtilized =
                  this.employeeForm.value.employees[
                    this.allocateIndex
                  ].isUtilized;
                emp.allocationStatus =
                  this.employeeForm.value.employees[
                    this.allocateIndex
                  ].allocationStatus;
                emp.billablePercentage = 0;
                // emp.billablePercentage =
                //   this.employeeForm.value.employees[
                //     this.allocateIndex
                //   ].billablePercentage;
                emp.createdBy = 0;

                emp.modifiedBy = 0;

                emp.createdOn = '2022-12-09T12:29:43.793Z';
                emp.modifiedOn = '2022-12-09T12:29:43.793Z';
                emp.startDate = '2022-12-09T12:29:43.793Z';
                emp.endDate = '2022-12-09T12:29:43.793Z';
                emp.remarks =
                  this.employeeForm.value.employees[this.allocateIndex].remarks;
                emp.IsDeleted = false;

                formArray.patchValue([emp]);
                this.toastr.success(
                  'Success!',
                  'employee allocated Successfully!'
                );
                this.allocateprojectservice
                  .addEmployeeAllocation(emp)
                  .subscribe(
                    (data) => {
                      this.projectAllocationData = data;
                      this.alert = true;
                      this.perCount = 0;
                    },
                    (error) => {
                      this.message = error.error.text;
                      this.alert = true;
                      this.perCount = 0;
                    }
                  );
              });
            }
          }
        }
      });
  }
}
export class empAllocation {
  public allocationId: any;
  public projectId: any;
  public employeeId: any;
  public startDate: any;
  public endDate: any;
  public allocationStatus: any;
  public isBillable: any;
  public isUtilized: any;
  public allocationPercentage: any;
  public billablePercentage: number = 0;
  public remarks: any;
  public isDeleted: any;
  public createdBy: any;
  public modifiedBy: any;
  public createdOn: any;
  public modifiedOn: any;
  public IsDeleted: boolean = false;
}
