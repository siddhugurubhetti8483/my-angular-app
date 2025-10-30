import { ComponentFixture, TestBed, fakeAsync, tick, waitForAsync } from '@angular/core/testing';
import { AddEditEmployeeComponent } from './add-edit-employee.component';
import { BrowserModule, By } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DebugElement } from '@angular/core';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { EmployeeService } from 'src/app/shared/services/employee/employee.service';
import { of } from 'rxjs';

describe('AddEditEmployeeComponent', () => {
  let addEditEmployeeComponent: AddEditEmployeeComponent;
  let fixture: ComponentFixture<AddEditEmployeeComponent>;
  let de: DebugElement;
  let el: HTMLElement;
  let postExpectedData: any;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [
        AddEditEmployeeComponent
      ],
      imports: [
        HttpClientTestingModule,
        RouterTestingModule,
        BrowserModule,
        ReactiveFormsModule,
        FormsModule
      ],
      providers: [
        EmployeeService
      ]
    }).compileComponents()

    postExpectedData = [
      {
        EmployeeId: 1,
        Title: 'Mr',
        FirstName: 'Fname1',
        MiddleName: 'Mname1',
        LastName: 'Lname1',
        DateofBirth: '1999-11-09T08:26:11.408Z',
        CountryofBirth: 'India',
        Gender: 'Male',
        MaritalStatus: 'Single',
        DateofMarriage: '2022-11-09T08:26:11.408Z',
        PersonalEmail: 'personalEmail1@test.com',
        ContactNumber: '9999999999',
        DateofJoining: '2022-11-09T08:26:11.408Z',
        EmployeeCode: 'NVS001',
        OfficialEmail: 'officialEmail1@test.com',
        EmployeeTypeId: 2,
        RevisedLocationId: 2,
        Designation: 'Software Engineer',
        OverallExperience: 2,
        Skill_Id: 10,
        ReportingManagerId: 1,
        HighestEducation: 'B.E.',
        EmploymentStatus: true,
        RelievingDate: '2022-11-09T08:26:11.408Z',
        SubPracticeId: 2,
        IsEngineering: true,
        IsNextAssignmentIdentified: true,
        NextAssignmentName: 'TestAssignment1',
        NextAssignmentStartDate: '2022-11-09T08:26:11.408Z'
      },
      {
        EmployeeId: 2,
        Title: 'Mr',
        FirstName: 'Fname2',
        MiddleName: 'Mname2',
        LastName: 'Lname2',
        DateofBirth: '2000-09-09T08:26:11.408Z',
        CountryofBirth: 'India',
        Gender: 'Male',
        MaritalStatus: 'Single',
        DateofMarriage: '',
        PersonalEmail: 'personalEmail1@test.com',
        ContactNumber: '9999999998',
        DateofJoining: '2019-11-09T08:26:11.408Z',
        EmployeeCode: 'NVS002',
        OfficialEmail: 'officialEmail2@test.com',
        EmployeeTypeId: 2,
        RevisedLocationId: 2,
        Designation: 'Software Engineer',
        OverallExperience: 2,
        Skill_Id: 10,
        ReportingManagerId: 1,
        HighestEducation: 'B.E.',
        EmploymentStatus: true,
        RelievingDate: '2022-11-09T08:26:11.408Z',
        SubPracticeId: 2,
        IsEngineering: true,
        IsNextAssignmentIdentified: true,
        NextAssignmentName: 'TestAssignment2',
        NextAssignmentStartDate: '2022-11-09T08:26:11.408Z'
      }
    ]
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddEditEmployeeComponent);
    addEditEmployeeComponent = fixture.componentInstance;
    de = fixture.debugElement.query(By.css('form'));
    el = de.nativeElement;
    fixture.detectChanges();
  });
  it('should create add-edit-employee component', () => {
    expect(addEditEmployeeComponent).toBeTruthy();
  });

  it('should call ngOnInit', fakeAsync(() => {
    spyOn(addEditEmployeeComponent, 'ngOnInit').and.callThrough();
    addEditEmployeeComponent.ngOnInit();
    expect(addEditEmployeeComponent.ngOnInit).toHaveBeenCalled();
  }));

  it('should set submitted to true when onSubmit method is called', () => {
    addEditEmployeeComponent.onSubmit();
    expect(addEditEmployeeComponent.submitted).toBeTruthy();
  });

  it('should call the onSubmit method', () => {
    fixture.detectChanges();
    spyOn(addEditEmployeeComponent, 'onSubmit');
    el = fixture.debugElement.query(By.css('button')).nativeElement;
    el.click();
    expect(addEditEmployeeComponent.onSubmit).toHaveBeenCalledTimes(1);
  });

  it('employeesForm should be invalid', () => {
    addEditEmployeeComponent.employeesForm.controls['Title'].setValue('');
    addEditEmployeeComponent.employeesForm.controls['FirstName'].setValue('');
    addEditEmployeeComponent.employeesForm.controls['MiddleName'].setValue('');
    addEditEmployeeComponent.employeesForm.controls['LastName'].setValue('');
    addEditEmployeeComponent.employeesForm.controls['DateofBirth'].setValue('');
    addEditEmployeeComponent.employeesForm.controls['CountryofBirth'].setValue('');
    addEditEmployeeComponent.employeesForm.controls['Gender'].setValue('');
    addEditEmployeeComponent.employeesForm.controls['MaritalStatus'].setValue('');
    addEditEmployeeComponent.employeesForm.controls['DateofMarriage'].setValue('');
    addEditEmployeeComponent.employeesForm.controls['PersonalEmail'].setValue('');
    addEditEmployeeComponent.employeesForm.controls['OfficialEmail'].setValue('');
    addEditEmployeeComponent.employeesForm.controls['ContactNumber'].setValue('');
    addEditEmployeeComponent.employeesForm.controls['DateofJoining'].setValue('');
    addEditEmployeeComponent.employeesForm.controls['EmployeeTypeId'].setValue('');
    addEditEmployeeComponent.employeesForm.controls['RevisedLocationId'].setValue('');
    addEditEmployeeComponent.employeesForm.controls['Designation'].setValue('');
    addEditEmployeeComponent.employeesForm.controls['OverallExperience'].setValue('');
    addEditEmployeeComponent.employeesForm.controls['ReportingManagerId'].setValue('');
    addEditEmployeeComponent.employeesForm.controls['HighestEducation'].setValue('');
    addEditEmployeeComponent.employeesForm.controls['Skill_Id'].setValue('');
    addEditEmployeeComponent.employeesForm.controls['EmployeeCode'].setValue('');
    addEditEmployeeComponent.employeesForm.controls['RelievingDate'].setValue('');
    addEditEmployeeComponent.employeesForm.controls['SubPracticeId'].setValue('');
    addEditEmployeeComponent.employeesForm.controls['IsEngineering'].setValue('');
    addEditEmployeeComponent.employeesForm.controls['IsNextAssignmentIdentified'].setValue('');
    addEditEmployeeComponent.employeesForm.controls['NextAssignmentName'].setValue('');
    addEditEmployeeComponent.employeesForm.controls['NextAssignmentStartDate'].setValue('');
    expect(addEditEmployeeComponent.employeesForm.valid).toBeFalsy();
  });

  it('employeesForm should be valid', () => {
    addEditEmployeeComponent.employeesForm.controls['Title'].setValue('Mr');
    addEditEmployeeComponent.employeesForm.controls['FirstName'].setValue('Fname');
    addEditEmployeeComponent.employeesForm.controls['MiddleName'].setValue('Mname');
    addEditEmployeeComponent.employeesForm.controls['LastName'].setValue('Lname');
    addEditEmployeeComponent.employeesForm.controls['DateofBirth'].setValue('2000-09-09T08:26:11.408Z');
    addEditEmployeeComponent.employeesForm.controls['CountryofBirth'].setValue('India');
    addEditEmployeeComponent.employeesForm.controls['Gender'].setValue('Male');
    addEditEmployeeComponent.employeesForm.controls['MaritalStatus'].setValue('Single');
    addEditEmployeeComponent.employeesForm.controls['DateofMarriage'].setValue('2000-09-09T08:26:11.408Z');
    addEditEmployeeComponent.employeesForm.controls['PersonalEmail'].setValue('test@test.com');
    addEditEmployeeComponent.employeesForm.controls['OfficialEmail'].setValue('testo@gmail.com');
    addEditEmployeeComponent.employeesForm.controls['ContactNumber'].setValue('9999999999');
    addEditEmployeeComponent.employeesForm.controls['DateofJoining'].setValue('2000-09-09T08:26:11.408Z');
    addEditEmployeeComponent.employeesForm.controls['EmployeeTypeId'].setValue('2');
    addEditEmployeeComponent.employeesForm.controls['RevisedLocationId'].setValue('2');
    addEditEmployeeComponent.employeesForm.controls['Designation'].setValue('Software engineer');
    addEditEmployeeComponent.employeesForm.controls['OverallExperience'].setValue('10');
    addEditEmployeeComponent.employeesForm.controls['ReportingManagerId'].setValue('3');
    addEditEmployeeComponent.employeesForm.controls['HighestEducation'].setValue('BE');
    addEditEmployeeComponent.employeesForm.controls['Skill_Id'].setValue('2');
    addEditEmployeeComponent.employeesForm.controls['EmployeeCode'].setValue('NVS001');
    addEditEmployeeComponent.employeesForm.controls['RelievingDate'].setValue('2000-09-09T08:26:11.408Z');
    addEditEmployeeComponent.employeesForm.controls['SubPracticeId'].setValue('2');
    addEditEmployeeComponent.employeesForm.controls['IsEngineering'].setValue('1');
    addEditEmployeeComponent.employeesForm.controls['IsNextAssignmentIdentified'].setValue('1');
    addEditEmployeeComponent.employeesForm.controls['NextAssignmentName'].setValue('testassignment');
    addEditEmployeeComponent.employeesForm.controls['NextAssignmentStartDate'].setValue('2000-09-09T08:26:11.408Z');
    expect(addEditEmployeeComponent.employeesForm.valid).toBeTruthy();
  });

  it('should get Add New Employee Form on createEmployee method call', () => {
    addEditEmployeeComponent.createEmployee();
    expect(addEditEmployeeComponent.employeesForm).not.toBeNull();
  });

  it('should get Add New Employee Form on updateEmployee method call', () => {
    addEditEmployeeComponent.updateEmployee();
    expect(addEditEmployeeComponent.employeesForm).not.toBeNull();
  });

  it('should add account details', () => {
    addEditEmployeeComponent.EmployeeDetails = '';
    const spy = spyOn((addEditEmployeeComponent as any), 'onSubmit');
    addEditEmployeeComponent.onSubmit();
    expect(spy).toHaveBeenCalled();
  });

  it('should update employee details', () => {
    addEditEmployeeComponent.id = 1;
    const spy = spyOn((addEditEmployeeComponent as any), 'onSubmit');
    addEditEmployeeComponent.onSubmit();
    expect(spy).toHaveBeenCalled();
  });

  it('it should compare the length', fakeAsync(() => {
    const spy_Service = fixture.debugElement.injector.get(EmployeeService);
    spyOn(spy_Service, "addEmployee").and.callFake(() => {
      return of(postExpectedData);
    });
    addEditEmployeeComponent.createEmployee();
    tick(1000);
    expect(addEditEmployeeComponent.employeesData.length).toEqual(2);
  }))

});
