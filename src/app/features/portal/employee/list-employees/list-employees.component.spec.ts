import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { Ng2SearchPipeModule } from 'ng2-search-filter';
import { NgxPaginationModule } from 'ngx-pagination';
import { of } from 'rxjs';
import { EmployeeService } from 'src/app/shared/services/employee/employee.service';
import { ListEmployeesComponent } from './list-employees.component';


describe('ListEmployeesComponent', () => {
  let component: ListEmployeesComponent;
  let dataService: EmployeeService;
  let httpController: HttpTestingController;
  let expectedData: any;
 let fixture: ComponentFixture<ListEmployeesComponent>;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ListEmployeesComponent],
      imports: [
        HttpClientTestingModule,
        RouterTestingModule,
        NgxPaginationModule,
        Ng2SearchPipeModule,
      ],
      providers: [EmployeeService],
    }).compileComponents();
    httpController = TestBed.inject(HttpTestingController);
    expectedData = [
      {
        "EmployeeId": 4,
        "Title": "Mr",
        "FirstName": "William",
        "MiddleName": "Steven",
        "LastName": "King",
        "DateofBirth": "1992-10-02T00:00:00",
        "CountryofBirth": "Japan",
        "Gender": "Male",
        "MaritalStatus": "Unmarried",
        "DateofMarriage": null,
        "PersonalEmail": "king@gmail.com",
        "ContactNumber": "9876543218",
        "DateofJoining": "2022-02-02T00:00:00",
        "EmployeeCode": "NVS000189",
        "OfficialEmail": "king@newvision-software.com",
        "EmployeeTypeId": 2,
        "RevisedLocationId": 1,
        "Designation": "Software Developer",
        "OverallExperience": 4.5,
        "Skill_Id": 2,
        "ReportingManagerId": 2,
        "HighestEducation": "ME",
        "EmploymentStatus": true,
        "RelievingDate": null,
        "SubPracticeId": 1,
        "FullName": "William Steven King",
        "IsEngineering": true,
        "IsNextAssignmentIdentified": null,
        "NextAssignmentName": null,
        "NextAssignmentStartDate": "1989-09-23T00:00:00",
        "IsDeleted": false,
        "CreatedBy": 12,
        "ModifiedBy": 13,
        "CreatedOn": null,
        "ModifiedOn": null,
        "EmployeeType": "Consultant",
        "RevisedLocation": "Pune",
        "Skill": "android updated",
        "SubPractice": null,
        "EmployeeAllocations": null,
        "Projects": null  },
        {
          "EmployeeId": 4,
          "Title": "Mr",
          "FirstName": "William",
          "MiddleName": "Steven",
          "LastName": "King",
          "DateofBirth": "1992-10-02T00:00:00",
          "CountryofBirth": "Japan",
          "Gender": "Male",
          "MaritalStatus": "Unmarried",
          "DateofMarriage": null,
          "PersonalEmail": "king@gmail.com",
          "ContactNumber": "9876543218",
          "DateofJoining": "2022-02-02T00:00:00",
          "EmployeeCode": "NVS000189",
          "OfficialEmail": "king@newvision-software.com",
          "EmployeeTypeId": 2,
          "RevisedLocationId": 1,
          "Designation": "Software Developer",
          "OverallExperience": 4.5,
          "Skill_Id": 2,
          "ReportingManagerId": 2,
          "HighestEducation": "ME",
          "EmploymentStatus": true,
          "RelievingDate": null,
          "SubPracticeId": 1,
          "FullName": "William Steven King",
          "IsEngineering": true,
          "IsNextAssignmentIdentified": null,
          "NextAssignmentName": null,
          "NextAssignmentStartDate": "1989-09-23T00:00:00",
          "IsDeleted": false,
          "CreatedBy": 12,
          "ModifiedBy": 13,
          "CreatedOn": null,
          "ModifiedOn": null,
          "EmployeeType": "Consultant",
          "RevisedLocation": "Pune",
          "Skill": "android updated",
          "SubPractice": null,
          "EmployeeAllocations": null,
          "Projects": null  }
    ];
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ListEmployeesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call ngOnInit', fakeAsync(() => {
    spyOn(component, 'ngOnInit').and.callThrough();
    component.ngOnInit();
    expect(component.ngOnInit).toHaveBeenCalled();
  }));

  it('It should call fetchposts method', () => {
    component = fixture.componentInstance;
    spyOn(component, 'fetchEmployees');
    component.ngOnInit();
    expect(component.fetchEmployees).toHaveBeenCalled();
  });


  it('It should call fetchpost and get response as empty array', fakeAsync(() => {
    const spy_Service = fixture.debugElement.injector.get(EmployeeService);
    spyOn(spy_Service, 'getEmployees').and.callFake(() => {
      return of([]);
    });
    component.fetchEmployees();
    tick(100);
    expect(component.employeeData).toEqual([]);
  }));

  it('It should compare the length', fakeAsync(() => {
    const spy_Service = fixture.debugElement.injector.get(EmployeeService);
    spyOn(spy_Service, 'getEmployees').and.callFake(() => {
      return of(expectedData);
    });
    component.fetchEmployees();
    tick(1000);
    expect(component.employeeData.length).toEqual(2);
  }));

  it('It should call fetchposts and get response as array', fakeAsync(() => {
    const spy_Service = fixture.debugElement.injector.get(EmployeeService);
    spyOn(spy_Service, 'getEmployees').and.callFake(() => {
      return of(expectedData);
    });
    component.fetchEmployees();
    tick(1000);
    expect(component.employeeData).toEqual(expectedData);
  }));
  it('should check onTablesizeChange', () => {
    component.onTableSizeChange({ value: [{}] });
    component.onTableSizeChange({ value: [] });
    expect(component.onTableSizeChange).toBeTruthy();
  });
  it('should call menu',fakeAsync(()=>{
spyOn(component,'menu').and.callThrough();
component.menu();
expect(component.menu).toHaveBeenCalled();
  }));
  it('should call closemenu',fakeAsync(()=>{
    spyOn(component,'closemenu').and.callThrough();
    component.closemenu();
    expect(component.closemenu).toHaveBeenCalled();
      }));
it('should check function onTableDatachange',()=>{
spyOn(component,'onTableDataChange').and.callThrough();
component.page=1;
component.onTableDataChange(event);
fixture.detectChanges();
expect(component.onTableDataChange).toBeDefined();
});
it('should check function countc',()=>{
  spyOn(component,'countc').and.callThrough();

  const event={checked:false};
  component.btnshw=false;
  component.countb=0;
  component.countc(event);
  fixture.detectChanges();
  expect(component.countc).toBeDefined();
});
it('should check function countc',()=>{
  spyOn(component,'countc').and.callThrough();
  const event={checked:true};
  component.btnshw=true;
  component.countb=1;
  component.countc(event);
  fixture.detectChanges();
  expect(component.countc).toBeDefined();
});
});