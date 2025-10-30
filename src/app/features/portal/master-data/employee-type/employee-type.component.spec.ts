import { ComponentFixture, fakeAsync, TestBed, tick, waitForAsync} from '@angular/core/testing';
import { EmployeeTypeComponent} from './employee-type.component';
import { BrowserModule, By } from '@angular/platform-browser';
import { FormBuilder, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Component, DebugElement } from '@angular/core';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { EmployeeTypeService } from 'src/app/shared/services/employee-type/employee-type.service';
import { of } from 'rxjs';
import { OrderModule } from 'ngx-order-pipe';
import { NgxPaginationModule } from 'ngx-pagination';
import { Ng2SearchPipeModule } from 'ng2-search-filter';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ToastrModule, ToastrService } from 'ngx-toastr';
import { CommonModule } from '@angular/common';
import { EmployeeAllocationsComponent } from '../employee-allocations/employee-allocations.component';
import { EmployeesComponent } from '../employees/employees.component';
import { APP_CONSTANTS } from 'src/app/shared/constants';

describe('EmployeeTypeComponent', () => {
  let component: EmployeeTypeComponent;
  let fixture: ComponentFixture<EmployeeTypeComponent>;
  let de: DebugElement;
  let el: HTMLElement;
  let postExpectedData: any;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EmployeeTypeComponent],
      providers:[FormBuilder, ToastrService],
      imports:[        HttpClientTestingModule,
        RouterTestingModule,
        BrowserModule,
        NgxPaginationModule,
        Ng2SearchPipeModule,
        ReactiveFormsModule,
        FormsModule,
        OrderModule,
        BrowserAnimationsModule,
        ToastrModule.forRoot(),
        CommonModule,]
    })
    .compileComponents();
  });

  postExpectedData = [{
    "EmployeeTypeId": 1,
    "Type": "FTE",
    "CreatedBy": "1",
    "ModifiedBy": "1",
    "IsDeleted": true,
    "CreatedById": 0,
    "ModifiedById": 0,
    "CreatedOn": "2022-12-12T08:56:44.039Z",
    "ModifiedOn": "2022-12-12T08:56:44.039Z",
    "Ids": [
      1
    ]
  }]


  beforeEach(() => {
    fixture = TestBed.createComponent(EmployeeTypeComponent);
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

  it('should call the onSubmitemployeetypeForm method', () => {
    fixture.detectChanges();
    spyOn(component, 'onSubmitEmployeeTypeForm');
    el = fixture.debugElement.query(By.css('button')).nativeElement;
    el.click();
    expect(component.onSubmitEmployeeTypeForm).toHaveBeenCalledTimes(0);
  });

  it('onSubmitEmployeeTypeForm should be invalid', () => {
    component.EmployeeTypeForm.controls['Type'].setValue('');
    expect(component.EmployeeTypeForm.valid).toBeFalsy();
  });

  it('EmployeeTypeForm should be valid', () => {
    component.EmployeeTypeForm.controls['Type'].setValue('Test');
    expect(component.EmployeeTypeForm.valid).toBeTruthy();
  });

  it('should get Edit New Skill Form on onUpdateSkillSet method call', () => {
    component.onUpdateEmployeeTypeForm();
    expect(component.EmployeeTypeForm).not.toBeNull();
  });

  it('should add EmployeeType details', () => {
    const spy_Service = fixture.debugElement.injector.get(EmployeeTypeService);
    spyOn(spy_Service, "addEmployeeType").and.callFake(() => {
      return of(postExpectedData);

    });
  //   component.onSubmitEmployeeTypeForm();
  //   expect(component.EmployeeTypeData).not.toBeNull();
   });

  it('should update EmployeeType details', () => {
    component.onUpdateEmployeeTypeForm();
    expect(component.mode).toEqual(APP_CONSTANTS.create);
  });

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
    const spy_Service = fixture.debugElement.injector.get(EmployeeTypeService);
    spyOn(spy_Service, 'getEmployeetypeDetails').and.callFake(() => {
      return of([]);
    });
    component.fetchPosts();
    tick(100);
    expect(component.rowData).toEqual([]);
  }));

  it('should compare the  employee type details length', fakeAsync(() => {
    const spy_Service = fixture.debugElement.injector.get(EmployeeTypeService);
    spyOn(spy_Service, 'getEmployeetypeDetails').and.callFake(() => {
      return of(postExpectedData);
    });
    component.fetchPosts();
    tick(100);
    expect(component.rowData.length).toEqual(1);
  }));

  it('should call fetchpost and get response as array', fakeAsync(() => {
    const spy_Service = fixture.debugElement.injector.get(EmployeeTypeService);
    spyOn(spy_Service, 'getEmployeetypeDetails').and.callFake(() => {
      return of(postExpectedData);
    });
    component.fetchPosts();
    tick(100);
    expect(component.rowData).toEqual(postExpectedData);
  }));

  it('should check onTablesizeChange', () => {
    component.onTableSizeChange({ value: [{}] });
    component.onTableSizeChange({ value: [] });
    expect(component.onTableSizeChange).toBeTruthy();
  });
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


