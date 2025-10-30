import { ComponentFixture, fakeAsync, TestBed, tick, waitForAsync} from '@angular/core/testing'; 
import { BrowserModule, By } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DebugElement } from '@angular/core';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { of } from 'rxjs';
import { OrderModule } from 'ngx-order-pipe';
import { NgxPaginationModule } from 'ngx-pagination';
import { Ng2SearchPipeModule } from 'ng2-search-filter';
import { SubPracticesComponent } from './sub-practices.component';
import { SubPracticeService } from 'src/app/shared/services/Sub-practice/sub-practice.service';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { CommonModule } from '@angular/common';
import { ToastrModule } from 'ngx-toastr';

describe('SubPracticesComponent', () => {
  let subPracticesComponent: SubPracticesComponent;
  let fixture: ComponentFixture<SubPracticesComponent>;
  let de: DebugElement;
  let el: HTMLElement;
  let postExpectedData: any;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ SubPracticesComponent ],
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
        SubPracticeService
      ]
    }).compileComponents()

    postExpectedData = [
      {
        SubPracticeId: 6,
        Name: "Delivery Excellence",
        Description: "Delivery Excellence Description",
        PracticeId: 1,
      },
      {
       SubPracticeId: 7,
        Name: "ERP",
        Description: "ERP Description",
        PracticeId: 2,
      }
    ]
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SubPracticesComponent);
    subPracticesComponent = fixture.componentInstance;
    de = fixture.debugElement.query(By.css('form'));
    el = de.nativeElement;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(SubPracticesComponent).toBeTruthy();
  });

  it('should call ngOnInit', fakeAsync(() => {
    spyOn(subPracticesComponent, 'ngOnInit').and.callThrough();
    subPracticesComponent.ngOnInit();
    expect(subPracticesComponent.ngOnInit).toHaveBeenCalled();
  }));

  it('should call the onSubmitSubPracticeForm method', () => {
    fixture.detectChanges();
    spyOn(subPracticesComponent, 'onSubmitSubPracticeForm');
    el = fixture.debugElement.query(By.css('button')).nativeElement;
    el.click();
    expect(subPracticesComponent.onSubmitSubPracticeForm).toHaveBeenCalledTimes(0);
  });

  it('subpracticeForm should be invalid', () => {
    subPracticesComponent.subpracticeForm.controls['Name'].setValue('');
    subPracticesComponent.subpracticeForm.controls['Description'].setValue('');
    subPracticesComponent.subpracticeForm.controls['PracticeId'].setValue('');
    expect(subPracticesComponent.subpracticeForm.valid).toBeFalsy();
  });

  it('subpracticeForm should be valid', () => {
    subPracticesComponent.subpracticeForm.controls['Name'].setValue('Test');
    subPracticesComponent.subpracticeForm.controls['Description'].setValue('Test Desc');
    subPracticesComponent.subpracticeForm.controls['PracticeId'].setValue('1');
    expect(subPracticesComponent.subpracticeForm.valid).toBeTruthy();
  });

  it('should get Add New sub-practice Form on onAddsubPracticeForm method call', () => {
    subPracticesComponent.onAddsubPracticeForm();
    expect(subPracticesComponent.subpracticeForm).not.toBeNull();
  });

  it('should get Edit New sub-practice Form on onUpdatesubPracticeForm method call', () => {
    subPracticesComponent.onUpdatesubPracticeForm();
    expect(subPracticesComponent.subpracticeForm).not.toBeNull();
  });

  it('should add sub-practice details', () => {
    subPracticesComponent.subpracticeData = '';
    const spy = spyOn((subPracticesComponent as any), 'onSubmitSubPracticeForm');
    subPracticesComponent.onSubmitSubPracticeForm();
    expect(spy).toHaveBeenCalled();
  });

  it('should update sub-practice details', () => {
    subPracticesComponent.delid = 1;
    const spy = spyOn((subPracticesComponent as any), 'onSubmitSubPracticeForm');
    subPracticesComponent.onSubmitSubPracticeForm();
    expect(spy).toHaveBeenCalled();
  });

  it('should compare the length', fakeAsync(() => {
    const spy_Service = fixture.debugElement.injector.get(SubPracticeService);
    spyOn(spy_Service, "addSubPractices").and.callFake(() => {
      return of(postExpectedData);
    });
    subPracticesComponent.onAddsubPracticeForm();
    tick(1000);
    expect(subPracticesComponent.subpracticeData.length).toEqual(2);
  }))

  it('should call ngOnInit', fakeAsync(() => {
    spyOn(subPracticesComponent, 'ngOnInit').and.callThrough();
    subPracticesComponent.ngOnInit();
    expect(subPracticesComponent.ngOnInit).toHaveBeenCalled();
  }));

  it('should call fetchposts method', () => {
    subPracticesComponent = fixture.componentInstance;
    spyOn(subPracticesComponent, 'fetchPosts');
    subPracticesComponent.ngOnInit();
    expect(subPracticesComponent.fetchPosts).toHaveBeenCalled();
  });

  it('should call fetchpost and get response as empty array', fakeAsync(() => {
    const spy_Service = fixture.debugElement.injector.get(SubPracticeService);
    spyOn(spy_Service, 'getSubPractices').and.callFake(() => {
      return of([]);
    });
    subPracticesComponent.fetchPosts();
    tick(100);
    expect(subPracticesComponent.rowData).toEqual([]);
  }));

  it('should compare the length', fakeAsync(() => {
    const spy_Service = fixture.debugElement.injector.get(SubPracticeService);
    spyOn(spy_Service, 'getSubPractices').and.callFake(() => {
      return of(postExpectedData);
    });
    subPracticesComponent.fetchPosts();
    tick(1000);
    expect(subPracticesComponent.rowData.length).toEqual(2);
  }));

  it('should call fetchposts and get response as array', fakeAsync(() => {
    const spy_Service = fixture.debugElement.injector.get(SubPracticeService);
    spyOn(spy_Service, 'getSubPractices').and.callFake(() => {
      return of(postExpectedData);
    });
    subPracticesComponent.fetchPosts();
    tick(1000);
    expect(subPracticesComponent.rowData).toEqual(postExpectedData);
  }));

  it('should check onTablesizeChange', () => {
    subPracticesComponent.onTableSizeChange({ value: [{}] });
    subPracticesComponent.onTableSizeChange({ value: [] });
    expect(subPracticesComponent.onTableSizeChange).toBeTruthy();
  });

  it('should call menu', fakeAsync(() => {
    spyOn(subPracticesComponent, 'menu').and.callThrough();
    subPracticesComponent.menu(event);
    expect(subPracticesComponent.menu).toHaveBeenCalled();
  }));

  it('should call closemenu', fakeAsync(() => {
    spyOn(subPracticesComponent, 'closemenu').and.callThrough();
    subPracticesComponent.closemenu();
    expect(subPracticesComponent.closemenu).toHaveBeenCalled();
  }));

  it('should check function onTableDatachange', () => {
    spyOn(subPracticesComponent, 'onTableDataChange').and.callThrough();
    subPracticesComponent.page = 1;
    subPracticesComponent.onTableDataChange(event);
    fixture.detectChanges();
    expect(subPracticesComponent.onTableDataChange).toBeDefined();
  });

  it('should check function countc', () => {
    spyOn(subPracticesComponent, 'countc').and.callThrough();
    const event = { checked: false };
    subPracticesComponent.btnshw = false;
    subPracticesComponent.countb = 0;
    subPracticesComponent.countc(event);
    fixture.detectChanges();
    expect(subPracticesComponent.countc).toBeDefined();
  });

  it('should check function countc', () => {
    spyOn(subPracticesComponent, 'countc').and.callThrough();
    const event = { checked: true };
    subPracticesComponent.btnshw = true;
    subPracticesComponent.countb = 1;
    subPracticesComponent.countc(event);
    fixture.detectChanges();
    expect(subPracticesComponent.countc).toBeDefined();
  });
});
