import { CommonModule } from '@angular/common';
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
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { RouterTestingModule } from '@angular/router/testing';
import { Ng2SearchPipeModule } from 'ng2-search-filter';
import { OrderModule } from 'ngx-order-pipe';
import { NgxPaginationModule } from 'ngx-pagination';
import { ToastrModule } from 'ngx-toastr';
import { of } from 'rxjs';
import { ProjectService } from 'src/app/shared/services/project/project.service';
import { ListProjectComponent } from './list-project.component';
describe('ListProjectComponent', () => {
  let component: ListProjectComponent;
  let dataService: ProjectService;
  let httpController: HttpTestingController;
  let expectedData: any;
  let getUrl: any = 'https://localhost:7194/api/Projects/getProjects';
  let fixture: ComponentFixture<ListProjectComponent>;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ListProjectComponent],
      imports: [
        HttpClientTestingModule,
        RouterTestingModule,
        NgxPaginationModule,
        Ng2SearchPipeModule,
        BrowserAnimationsModule,
        ToastrModule.forRoot(),
        CommonModule,
        OrderModule
      ],
      providers: [ProjectService],
    }).compileComponents();
    httpController = TestBed.inject(HttpTestingController);
    expectedData = [
      
      {
        ProjectId: 2,
        Account: "Deloitte",
        ProjectName: "ABC Financials",
        Description: "ABC Financials Description",
        StartDate: "16-12-2021",
        EndDate: "16-12-2021",
        Status: "InProgress",
        ProjectCostingType: "T & M",
        ManagerName: "John Diego",
        Practices: "asdwsas",
        IsDeleted: false,
        CreatedBy: "Samar Patel",
        ModifiedBy: " ",
        CreatedOn: "25-12-2021",
        ModifiedOn: "02-12-2022"
      },
      {
        ProjectId: 3,
        Account: "jkl",
        ProjectName: "jyi",
        Description: "string",
        StartDate: "23-11-2022",
        EndDate: "23-11-2022",
        Status: "InActive",
        ProjectCostingType: "T & M",
        ManagerName: "abc abc",
        Practices: "Custom App and DevOps Microsoft; Azure Cloud",
        IsDeleted: false,
        CreatedBy: "Vishal Singh",
        ModifiedBy: " ",
        CreatedOn: "18-10-2021",
        ModifiedOn: "01-12-2022"
      },
    ];
  });
  beforeEach(() => {
    fixture = TestBed.createComponent(ListProjectComponent);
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
    spyOn(component, 'fetchPosts');
    component.ngOnInit();
    expect(component.fetchPosts).toHaveBeenCalled();
  });
  it('It should call fetchpost and get response as empty array', fakeAsync(() => {
    const spy_Service = fixture.debugElement.injector.get(ProjectService);
    spyOn(spy_Service, 'project').and.callFake(() => {
      return of([]);
    });
    component.fetchPosts();
    tick(100);
    expect(component.rowData).toEqual([]);
  }));
  it('It should compare the length', fakeAsync(() => {
    const spy_Service = fixture.debugElement.injector.get(ProjectService);
    spyOn(spy_Service, 'project').and.callFake(() => {
      return of(expectedData);
    });
    component.fetchPosts();
    tick(1000);
    expect(component.rowData.length).toEqual(2);
  }));
  it('It should call fetchposts and get response as array', fakeAsync(() => {
    const spy_Service = fixture.debugElement.injector.get(ProjectService);
    spyOn(spy_Service, 'project').and.callFake(() => {
      return of(expectedData);
    });
    component.fetchPosts();
    tick(1000);
    expect(component.rowData).toEqual(expectedData);
  }));
  it('should check onTablesizeChange', () => {
    component.onTableSizeChange({ value: [{}] });
    component.onTableSizeChange({ value: [] });
    expect(component.onTableSizeChange).toBeTruthy();
  });
  
  it('should check function onTableDatachange', () => {
    spyOn(component, 'onTableDataChange').and.callThrough();
    component.page = 1;
    component.onTableDataChange(event);
    fixture.detectChanges();
    expect(component.onTableDataChange).toBeDefined();
  });
});