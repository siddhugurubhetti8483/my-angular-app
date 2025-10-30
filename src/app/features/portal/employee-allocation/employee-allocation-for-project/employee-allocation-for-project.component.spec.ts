import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { BrowserModule, By } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DebugElement } from '@angular/core';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { EmployeeAllocationForProjectService } from 'src/app/shared/services/employee-allocation-for-project/employee-allocation-for-project.service';
import { EmployeeAllocationForProjectComponent } from './employee-allocation-for-project.component';
import { of } from 'rxjs';
import { ToastrModule } from 'ngx-toastr';
import { NgxPaginationModule } from 'ngx-pagination';
import { Ng2SearchPipeModule } from 'ng2-search-filter';
describe('EmployeeAllocationForProjectComponent', () => {
  let employeeAllocationForProjectComponent: EmployeeAllocationForProjectComponent;
  let fixture: ComponentFixture<EmployeeAllocationForProjectComponent>;
  let de: DebugElement;
  let el: HTMLElement;
  let employeeAllocationProjectService: EmployeeAllocationForProjectService;

  let expectedData: any;
  beforeEach(async () => {
    TestBed.configureTestingModule({
      declarations: [
        EmployeeAllocationForProjectComponent
      ],
      imports: [
        HttpClientTestingModule,
        RouterTestingModule,
        BrowserModule,
        NgxPaginationModule,
        Ng2SearchPipeModule,
        ReactiveFormsModule,
        FormsModule,
        ToastrModule.forRoot({
          positionClass: 'toast-bottom-right'
        })
      ],
      providers: [
        EmployeeAllocationForProjectService
      ]
    }).compileComponents()

    expectedData = [{
      EmployeeId: 1,
      ProjectId: 2,
      IsBillable: true,
      username: 0,
      StartDate: '16-12-2021',
      EndDate: '16-12-2023',
      UtilizationPercentage: 0,
      Billable: true,
      Status: 'string',
      IsActive: true,
      IsDeleted: true,
      CreatedBy: 0,
      ModifiedBy: 0,
      CreatedOn: '',
      Mode: 'string',
      ModifiedOn: '',
    },
    {
      EmployeeId: 2,
      ProjectId: 4,
      IsBillable: true,
      username: 0,
      StartDate: '16-12-2021',
      EndDate: '16-12-2021',
      UtilizationPercentage: 0,
      Billable: true,
      Status: 'string',
      IsActive: true,
      IsDeleted: true,
      CreatedBy: 0,
      ModifiedBy: 0,
      CreatedOn: '',
      Mode: 'string',
      ModifiedOn: '',
    }
    ];

  });

  beforeEach(async () => {
    fixture = TestBed.createComponent(EmployeeAllocationForProjectComponent);
    employeeAllocationForProjectComponent = fixture.componentInstance;
    employeeAllocationProjectService = TestBed.inject(EmployeeAllocationForProjectService)
    de = fixture.debugElement.query(By.css('form'));
    el = de.nativeElement;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(employeeAllocationForProjectComponent).toBeTruthy();
  });

  it('should call ngOnInit', fakeAsync(() => {
    spyOn(employeeAllocationForProjectComponent, 'ngOnInit').and.callThrough();
    employeeAllocationForProjectComponent.ngOnInit();
    expect(employeeAllocationForProjectComponent.ngOnInit).toHaveBeenCalled();
  }));
  it('It should compare the length', fakeAsync(() => {
    const spy_Service = fixture.debugElement.injector.get(
      EmployeeAllocationForProjectService
    );
    spyOn(spy_Service, 'getAllocatedEmployee').and.callFake(() => {
      return of(expectedData);
    });
    employeeAllocationForProjectComponent.getallocatedemployee(1);
    tick(1000);
    expect(employeeAllocationForProjectComponent.empData.length).toEqual(1);
  }));

  it('It should compare the length', fakeAsync(() => {
    const spy_Service = fixture.debugElement.injector.get(
      EmployeeAllocationForProjectService
    );
    spyOn(spy_Service, 'getAvailableEmployee').and.callFake(() => {
      return of(expectedData);
    });
    employeeAllocationForProjectComponent.availableEmployee();
    tick(1000);
    expect(employeeAllocationForProjectComponent.empData.length).toEqual(2);
  }));
});
