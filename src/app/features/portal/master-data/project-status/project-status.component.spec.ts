import { ComponentFixture, fakeAsync, TestBed, tick, waitForAsync} from '@angular/core/testing'; 
import { ProjectStatusComponent } from './project-status.component';
import { BrowserModule, By } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DebugElement } from '@angular/core';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { of } from 'rxjs';
import { OrderModule } from 'ngx-order-pipe';
import { NgxPaginationModule } from 'ngx-pagination';
import { Ng2SearchPipeModule } from 'ng2-search-filter';
import { ProjectStatusService } from 'src/app/shared/services/project-status-service/project-status.service';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { CommonModule } from '@angular/common';
import { ToastrModule } from 'ngx-toastr';



describe('ProjectStatusComponent', () => {
  let component: ProjectStatusComponent;
  let fixture: ComponentFixture<ProjectStatusComponent>;
  let de: DebugElement;
  let el: HTMLElement;
  let postExpectedData: any;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ ProjectStatusComponent ],
      imports: [
        HttpClientTestingModule,
        RouterTestingModule,
        BrowserModule,
        NgxPaginationModule,
        Ng2SearchPipeModule,
        ReactiveFormsModule,
        FormsModule,
        OrderModule,
        BrowserAnimationsModule,
        CommonModule,
        ToastrModule.forRoot(),
      ],
      providers: [
        ProjectStatusService
      ]
    }).compileComponents()

    postExpectedData = [
      {
        statusId: 1,
        status: "Active",
          },
      {
        statusId: 2,
        status: "InProgress",
          }
    ]
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProjectStatusComponent);
    component = fixture.componentInstance;
    de = fixture.debugElement.query(By.css('form'));
    el = de.nativeElement;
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

  it('should call the onSubmitPracticeForm method', () => {
    fixture.detectChanges();
    spyOn(component, 'onSubmitPracticeForm');
    el = fixture.debugElement.query(By.css('button')).nativeElement;
    el.click();
    expect(component.onSubmitPracticeForm).toHaveBeenCalledTimes(0);
  });

  it('practiceForm should be invalid', () => {
    component.practiceForm.controls['status'].setValue('');
    expect(component.practiceForm.valid).toBeFalsy();
  });

  it('practiceForm should be valid', () => {
    component.practiceForm.controls['status'].setValue('Test');
    
    expect(component.practiceForm.valid).toBeTruthy();
  });

  it('should get Add New Skill Form on onCreatePracticeForm method call', () => {
    component.onCreatePracticeForm();
    expect(component.practiceForm).not.toBeNull();
  });

  it('should get Edit New Skill Form on onUpdatePracticeForm method call', () => {
    component.onUpdatePracticeForm();
    expect(component.practiceForm).not.toBeNull();
  });

  it('should add skill details', () => {
    component.rowData = '';
    const spy = spyOn((component as any), 'onSubmitPracticeForm');
    component.onSubmitPracticeForm();
    expect(spy).toHaveBeenCalled();
  });

  it('should update skill details', () => {
    const spy = spyOn((component as any), 'onSubmitPracticeForm');
    component.onSubmitPracticeForm();
    expect(spy).toHaveBeenCalled();
  });

  it('should compare the length', fakeAsync(() => {
    const spy_Service = fixture.debugElement.injector.get(ProjectStatusService);
    spyOn(spy_Service, "addProjectStatus").and.callFake(() => {
      return of(postExpectedData);
    });
    component.onCreatePracticeForm();
    tick(1000);
    expect(component.rowData.length).toEqual(2);
  }))

  it('should call ngOnInit', fakeAsync(() => {
    spyOn(component, 'ngOnInit').and.callThrough();
    component.ngOnInit();
    expect(component.ngOnInit).toHaveBeenCalled();
  }));

  it('should call fetchposts method', () => {
    component = fixture.componentInstance;
    spyOn(component, 'fetchPosts');
    component.ngOnInit();
    expect(component.fetchPosts).toHaveBeenCalled();
  });

  it('should call fetchpost and get response as empty array', fakeAsync(() => {
    const spy_Service = fixture.debugElement.injector.get(ProjectStatusService);
    spyOn(spy_Service, 'getProjectstatus').and.callFake(() => {
      return of([]);
    });
    component.fetchPosts();
    tick(100);
    expect(component.rowData).toEqual([]);
  }));

  it('should compare the length', fakeAsync(() => {
    const spy_Service = fixture.debugElement.injector.get(ProjectStatusService);
    spyOn(spy_Service, 'getProjectstatus').and.callFake(() => {
      return of(postExpectedData);
    });
    component.fetchPosts();
    tick(1000);
    expect(component.rowData.length).toEqual(2);
  }));

  it('should call fetchposts and get response as array', fakeAsync(() => {
    const spy_Service = fixture.debugElement.injector.get(ProjectStatusService);
    spyOn(spy_Service, 'getProjectstatus').and.callFake(() => {
      return of(postExpectedData);
    });
    component.fetchPosts();
    tick(1000);
    expect(component.rowData).toEqual(postExpectedData);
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
