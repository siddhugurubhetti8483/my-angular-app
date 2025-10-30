import {
  HttpClientTestingModule,
  HttpTestingController,
} from '@angular/common/http/testing';
import {
  ComponentFixture,
  fakeAsync,
  TestBed,
  tick,
} from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { Ng2SearchPipeModule } from 'ng2-search-filter';
import { OrderModule } from 'ngx-order-pipe';
import { NgxPaginationModule } from 'ngx-pagination';
import { of } from 'rxjs';
import { EmployeeallocationService } from 'src/app/shared/services/employee-allocation/employee-allocation.service';
import { ListEmployeeAllocationComponent } from './list-employee-allocation.component';

describe('ListEmployeeAllocationComponent', () => {
  let component: ListEmployeeAllocationComponent;
  let dataService: EmployeeallocationService;
  let httpController: HttpTestingController;
  let expectedData: any;
  let expectedData1: any;
  let getUrl: any =
    'https://onenvops-api.azurewebsites.net/api/EmployeeAllocation/GetEmployeeAllocation';
  let fixture: ComponentFixture<ListEmployeeAllocationComponent>;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ListEmployeeAllocationComponent],
      imports: [
        HttpClientTestingModule,
        RouterTestingModule,
        NgxPaginationModule,
        Ng2SearchPipeModule,
        OrderModule
      ],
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
        EmployeeName: "Samar Patel",
        ProjectName: "YPLKMJ",
        StartDate: "30-09-2021",
        EndDate: "30-09-2021",
        AllocationStatus: "Current",
        AllocationPercentage: 50,
        IsBillable: false,
        IsUtilized: false,
        AllocationId: 6,
        status: "Unallocated",
        Remarks: "remark123XP",
        CreatedBy: "Vishal Singh",
        ModifiedBy: " ",
        CreatedOn: "13-10-2022",
        ModifiedOn: "02-12-2022"
      },
      {
        ProjectId: 5,
        EmployeeId: 70,
        EmployeeName: "SSDFF FFFFFFFFFF",
        ProjectName: "YPLKMJ",
        StartDate: "30-09-2021",
        EndDate: "30-09-2021",
        AllocationStatus: "Active",
        AllocationPercentage: 50,
        IsBillable: false,
        IsUtilized: false,
        AllocationId: 8,
        status: "Unallocated",
        Remarks: "remark123XP",
        CreatedBy: " ",
        ModifiedBy: " ",
        CreatedOn: "13-10-2022",
        ModifiedOn: "29-11-2022"
      },

    ];
  });
  beforeEach(() => {
    fixture = TestBed.createComponent(ListEmployeeAllocationComponent);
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
  it('It should call fetchEmployees method', () => {
    component = fixture.componentInstance;
    spyOn(component, 'fetchEmployees');
    component.ngOnInit();
    expect(component.fetchEmployees).toHaveBeenCalled();
  });
  it('It should call fetchpost and get response as empty array', fakeAsync(() => {
    const spy_Service = fixture.debugElement.injector.get(
      EmployeeallocationService
    );
    spyOn(spy_Service, 'getEmployeeAllocation').and.callFake(() => {
      return of([]);
    });
    component.fetchEmployees();
    tick(100);
    expect(component.employeeData).toEqual([]);
  }));
  it('It should compare the length', fakeAsync(() => {
    const spy_Service = fixture.debugElement.injector.get(
      EmployeeallocationService
    );
    spyOn(spy_Service, 'getEmployeeAllocation').and.callFake(() => {
      return of(expectedData1);
    });
    component.fetchEmployees();
    tick(1000);
    expect(component.employeeData.length).toEqual(2);
  }));
  it('It should call fetchEmployees and get response as array', fakeAsync(() => {
    const spy_Service = fixture.debugElement.injector.get(
      EmployeeallocationService
    );
    spyOn(spy_Service, 'getEmployeeAllocation').and.callFake(() => {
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
  it('should call menu', fakeAsync(() => {
    spyOn(component, 'menu').and.callThrough();
    component.menu();
    expect(component.menu).toHaveBeenCalled();
  }));
  it('should call closemenu', fakeAsync(() => {
    spyOn(component, 'closemenu').and.callThrough();
    component.closemenu();
    expect(component.closemenu).toHaveBeenCalled();
  }));
  it('should check function onTableDatachange', () => {
    spyOn(component, 'onTableDataChange').and.callThrough();
    component.page = 1;
    component.onTableDataChange(event);
    fixture.detectChanges();
    expect(component.onTableDataChange).toBeDefined();
  });
  it('Data will be same as Mockdata', fakeAsync(() => {
    const spy_Service = fixture.debugElement.injector.get(
      EmployeeallocationService
    );
    spyOn(spy_Service, 'getAllocatedEMpCounts').and.callFake(() => {
      return of(expectedData);
    });
    component.fetchAllocatedEmp();
    tick(1000);
    expect(component.rowData).toEqual(expectedData);
  }));
  it('Total Employees Accounts Allocation Count', fakeAsync(() => {
    const spy_Service = fixture.debugElement.injector.get(
      EmployeeallocationService
    );
    spyOn(spy_Service, 'getAllocatedEMpCounts').and.callFake(() => {
      return of(expectedData);
    });
    component.fetchAllocatedEmp();
    tick(1000);
    expect(component.rowData.data.totalEmployeesAllocationsCount).toEqual(16);
  }));
  it('Allocated Employee Count', fakeAsync(() => {
    const spy_Service = fixture.debugElement.injector.get(
      EmployeeallocationService
    );
    spyOn(spy_Service, 'getAllocatedEMpCounts').and.callFake(() => {
      return of(expectedData);
    });
    component.fetchAllocatedEmp();
    tick(1000);
    expect(component.rowData.data.activeEmployeesAllocationsCount).toEqual(3);
  }));
  it('Unallocated Employees Count', fakeAsync(() => {
    const spy_Service = fixture.debugElement.injector.get(
      EmployeeallocationService
    );
    spyOn(spy_Service, 'getAllocatedEMpCounts').and.callFake(() => {
      return of(expectedData);
    });
    component.fetchAllocatedEmp();
    tick(1000);
    expect(component.rowData.data.inactiveEmployeesAllocationsCount).toEqual(
      13
    );
  }));
  it('should check function countc', () => {
    spyOn(component, 'countc').and.callThrough();
    const event = { checked: false };
    component.btnshw = false;
    component.countb = 0;
    component.countc(event);
    fixture.detectChanges();
    expect(component.countc).toBeDefined();
  });
  it('should check function countc', () => {
    spyOn(component, 'countc').and.callThrough();
    const event = { checked: true };
    component.btnshw = true;
    component.countb = 1;
    component.countc(event);
    fixture.detectChanges();
    expect(component.countc).toBeDefined();
  });
});
