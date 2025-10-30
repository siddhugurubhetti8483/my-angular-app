import {
  ComponentFixture,
  fakeAsync,
  TestBed,
  tick,
} from '@angular/core/testing';
import { AllocateProjectComponent } from './allocate-project.component';
import { AllocateProjectService } from 'src/app/shared/services/employee-allocation/allocate-project.service';
import {
  HttpClientTestingModule,
  HttpTestingController,
} from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { of } from 'rxjs';

describe('AllocateProjectComponent', () => {
  let component: AllocateProjectComponent;
  let dataService: AllocateProjectService;
  let httpController: HttpTestingController;
  let expectedData: any;
  let expectedData1: any;
  let getUrl: any =
    'https://onenvops-api.azurewebsites.net/api/EmployeeAllocation/GetEmployeeAllocation';
  let fixture: ComponentFixture<AllocateProjectComponent>;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AllocateProjectComponent],
      imports: [HttpClientTestingModule, RouterTestingModule],
    }).compileComponents();
    expectedData = {
      data: {
        totalEmployeesAllocationsCount: 16,
        activeEmployeesAllocationsCount: 3,
        inactiveEmployeesAllocationsCount: 13,
      },
      message: 'Data fetch successfully',
    };
    expectedData1 = [
      {
        ProjectId: 5,
        EmployeeId: 13,
        EmployeeName: 'Samar Patel',
        ProjectName: 'YPLKMJ',
        StartDate: '30-09-2021',
        EndDate: '30-09-2021',
        AllocationStatus: 'Current',
        AllocationPercentage: 50,
        IsBillable: false,
        IsUtilized: false,
        AllocationId: 6,
        status: 'Unallocated',
        Remarks: 'remark123XP',
        CreatedBy: 'Vishal Singh',
        ModifiedBy: ' ',
        CreatedOn: '13-10-2022',
        ModifiedOn: '02-12-2022',
      },
      {
        ProjectId: 5,
        EmployeeId: 70,
        EmployeeName: 'SSDFF FFFFFFFFFF',
        ProjectName: 'YPLKMJ',
        StartDate: '30-09-2021',
        EndDate: '30-09-2021',
        AllocationStatus: 'Active',
        AllocationPercentage: 50,
        IsBillable: false,
        IsUtilized: false,
        AllocationId: 8,
        status: 'Unallocated',
        Remarks: 'remark123XP',
        CreatedBy: ' ',
        ModifiedBy: ' ',
        CreatedOn: '13-10-2022',
        ModifiedOn: '29-11-2022',
      },
    ];
  });
  beforeEach(() => {
    fixture = TestBed.createComponent(AllocateProjectComponent);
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
  it('It should call fetchpost and get response as empty array', fakeAsync(() => {
    const spy_Service = fixture.debugElement.injector.get(
      AllocateProjectService
    );
    spyOn(spy_Service, 'getEmployeeAllocation').and.callFake(() => {
      return of([]);
    });
    component.getEmployee();
    tick(100);
    expect(component.employeeAllocationData).toEqual([]);
  }));
  it('It should compare the length', fakeAsync(() => {
    const spy_Service = fixture.debugElement.injector.get(
      AllocateProjectService
    );
    spyOn(spy_Service, 'getEmployeeAllocation').and.callFake(() => {
      return of(expectedData1);
    });
    component.getEmployee();
    tick(1000);
    expect(component.employeeAllocationData.length).toEqual(2);
  }));
});
