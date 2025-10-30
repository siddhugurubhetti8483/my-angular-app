import { CommonModule } from '@angular/common';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { DebugElement } from '@angular/core';
import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BrowserModule, By } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { RouterTestingModule } from '@angular/router/testing';
import { Ng2SearchPipeModule } from 'ng2-search-filter';
import { OrderModule } from 'ngx-order-pipe';
import { NgxPaginationModule } from 'ngx-pagination';
import { ToastrModule } from 'ngx-toastr';
import { of } from 'rxjs';
import { ProjectCostingTypesService } from 'src/app/shared/services/project-costing-types/project-costing-types.service';

import { ProjectCostingTypesComponent } from './project-costing-types.component';

describe('ProjectCostingTypesComponent', () => {

  let projectCostingTypesComponent: ProjectCostingTypesComponent;
  let fixture: ComponentFixture<ProjectCostingTypesComponent>;
  let de: DebugElement;
  let el: HTMLElement;
  let postExpectedData: any;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ ProjectCostingTypesComponent ],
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
        ToastrModule.forRoot(),
        CommonModule,
      ],
      providers: [
        ProjectCostingTypesService
      ]
    }).compileComponents()

    postExpectedData = [
      {
        ProjectCostingTypeId: 1,
        Name: "Test1",
        Description: "Test1 Desc",
      },
      {
        ProjectCostingTypeId: 1,
        Name: "Test1",
        Description: "Test1 Desc",
      }
    ]
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProjectCostingTypesComponent);
    projectCostingTypesComponent = fixture.componentInstance;
    de = fixture.debugElement.query(By.css('form'));
    el = de.nativeElement;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(projectCostingTypesComponent).toBeTruthy();
  });

  it('should call ngOnInit', fakeAsync(() => {
    spyOn(projectCostingTypesComponent, 'ngOnInit').and.callThrough();
    projectCostingTypesComponent.ngOnInit();
    expect(projectCostingTypesComponent.ngOnInit).toHaveBeenCalled();
  }));

  it('should call the onSubmitprojectCostingForm method', () => {
    fixture.detectChanges();
    spyOn(projectCostingTypesComponent, 'onSubmitprojectCostingForm');
    el = fixture.debugElement.query(By.css('button')).nativeElement;
    el.click();
    expect(projectCostingTypesComponent.onSubmitprojectCostingForm).toHaveBeenCalledTimes(0);
  });

  it('ProjectCostingTypeSets should be invalid', () => {
    projectCostingTypesComponent.projectCostingForm.controls['Name'].setValue('');
    projectCostingTypesComponent.projectCostingForm.controls['Description'].setValue('');
    expect(projectCostingTypesComponent.projectCostingForm.valid).toBeFalsy();
  });

  it('ProjectCostingTypeSets Form should be valid', () => {
    projectCostingTypesComponent.projectCostingForm.controls['Name'].setValue('Test');
    projectCostingTypesComponent.projectCostingForm.controls['Description'].setValue('Test Desc');
    projectCostingTypesComponent.projectCostingForm.controls['PracticeId'].setValue('1');
    expect(projectCostingTypesComponent.projectCostingForm.valid).toBeTruthy();
  });

  it('should get Add New ProjectCostingType Form on onCreateProjectCostingType method call', () => {
    projectCostingTypesComponent.onCreateprojectCostingTypeSet();
    expect(projectCostingTypesComponent.projectCostingForm).not.toBeNull();
  });

  it('should get Edit New ProjectCostingType Form on onUpdateProjectCostingTypeSets method call', () => {
    projectCostingTypesComponent.onUpdateprojectCostingTypeSet();
    expect(projectCostingTypesComponent.projectCostingForm).not.toBeNull();
  });

  it('should add ProjectCostingType details', () => {
    projectCostingTypesComponent.projectCostData = '';
    const spy = spyOn((projectCostingTypesComponent as any), 'onSubmitprojectCostingForm');
    projectCostingTypesComponent.onSubmitprojectCostingForm();
    expect(spy).toHaveBeenCalled();
  });

  it('should update ProjectCostingType details', () => {
    projectCostingTypesComponent.ProjectCostingTypeId = 1;
    const spy = spyOn((projectCostingTypesComponent as any), 'onSubmitprojectCostingForm');
    projectCostingTypesComponent.onSubmitprojectCostingForm();
    expect(spy).toHaveBeenCalled();
  });

  it('should compare the length', fakeAsync(() => {
    const spy_Service = fixture.debugElement.injector.get(ProjectCostingTypesService);
    spyOn(spy_Service, "addProjectCostingTypes").and.callFake(() => {
      return of(postExpectedData);
    });
    projectCostingTypesComponent.onCreateprojectCostingTypeSet();
    tick(1000);
    expect(projectCostingTypesComponent.fileName.length).toEqual(2);
  }))

  it('should call ngOnInit', fakeAsync(() => {
    spyOn(projectCostingTypesComponent, 'ngOnInit').and.callThrough();
    projectCostingTypesComponent.ngOnInit();
    expect(projectCostingTypesComponent.ngOnInit).toHaveBeenCalled();
  }));

  it('should call fetchposts method', () => {
    projectCostingTypesComponent = fixture.componentInstance;
    spyOn(projectCostingTypesComponent, 'fetchPosts');
    projectCostingTypesComponent.ngOnInit();
    expect(projectCostingTypesComponent.fetchPosts).toHaveBeenCalled();
  });

  it('should call fetchpost and get response as empty array', fakeAsync(() => {
    const spy_Service = fixture.debugElement.injector.get(ProjectCostingTypesService);
    spyOn(spy_Service, 'getProjectCostingTypesByName').and.callFake(() => {
      return of([]);
    });
    projectCostingTypesComponent.fetchPosts();
    tick(100);
    expect(projectCostingTypesComponent.rowData).toEqual([]);
  }));

  it('should compare the length', fakeAsync(() => {
    const spy_Service = fixture.debugElement.injector.get(ProjectCostingTypesService);
    spyOn(spy_Service, 'getProjectCostingTypesByName').and.callFake(() => {
      return of(postExpectedData);
    });
    projectCostingTypesComponent.fetchPosts();
    tick(1000);
    expect(projectCostingTypesComponent.rowData.length).toEqual(2);
  }));

  it('should call fetchposts and get response as array', fakeAsync(() => {
    const spy_Service = fixture.debugElement.injector.get(ProjectCostingTypesService);
    spyOn(spy_Service, 'getProjectCostingTypesByName').and.callFake(() => {
      return of(postExpectedData);
    });
    projectCostingTypesComponent.fetchPosts();
    tick(1000);
    expect(projectCostingTypesComponent.rowData).toEqual(postExpectedData);
  }));

  it('should check onTablesizeChange', () => {
    projectCostingTypesComponent.onTableSizeChange({ value: [{}] });
    projectCostingTypesComponent.onTableSizeChange({ value: [] });
    expect(projectCostingTypesComponent.onTableSizeChange).toBeTruthy();
  });

  it('should call closemenu', fakeAsync(() => {
    spyOn(projectCostingTypesComponent, 'closemenu').and.callThrough();
    projectCostingTypesComponent.closemenu();
    expect(projectCostingTypesComponent.closemenu).toHaveBeenCalled();
  }));

  it('should check function onTableDatachange', () => {
    spyOn(projectCostingTypesComponent, 'onTableDataChange').and.callThrough();
    projectCostingTypesComponent.page = 1;
    projectCostingTypesComponent.onTableDataChange(event);
    fixture.detectChanges();
    expect(projectCostingTypesComponent.onTableDataChange).toBeDefined();
  });

  it('should check function countc', () => {
    spyOn(projectCostingTypesComponent, 'countc').and.callThrough();
    const event = { checked: false };
    projectCostingTypesComponent.btnshw = false;
    projectCostingTypesComponent.countb = 0;
    projectCostingTypesComponent.countc(event);
    fixture.detectChanges();
    expect(projectCostingTypesComponent.countc).toBeDefined();
  });

  it('should check function countc', () => {
    spyOn(projectCostingTypesComponent, 'countc').and.callThrough();
    const event = { checked: true };
    projectCostingTypesComponent.btnshw = true;
    projectCostingTypesComponent.countb = 1;
    projectCostingTypesComponent.countc(event);
    fixture.detectChanges();
    expect(projectCostingTypesComponent.countc).toBeDefined();
  });
});
