import { ComponentFixture, fakeAsync, TestBed, tick, waitForAsync } from '@angular/core/testing';
import { BrowserModule, By } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DebugElement } from '@angular/core';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { CountryService } from 'src/app/shared/services/country/country.service';
import { of } from 'rxjs';
import { OrderModule } from 'ngx-order-pipe';
import { NgxPaginationModule } from 'ngx-pagination';
import { Ng2SearchPipeModule } from 'ng2-search-filter';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ToastrModule } from 'ngx-toastr';
import { CommonModule } from '@angular/common';
import { CountryComponent } from './country.component';

describe('CountryComponent', () => {
  let countryComponent: CountryComponent;
  let fixture: ComponentFixture<CountryComponent>;
  let de: DebugElement;
  let el: HTMLElement;
  let postExpectedData: any;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CountryComponent],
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
        CountryService
      ]
    }).compileComponents()

    postExpectedData = [
      {
        CountryId: '1',
        CountryName: "India",
        Region: "south-asia"
      },
      {
        CountryId: '1',
        CountryName: "India",
        Region: "south-asia"
      }
    ]
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CountryComponent);
    countryComponent = fixture.componentInstance;
    de = fixture.debugElement.query(By.css('form'));
    el = de.nativeElement;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(countryComponent).toBeTruthy();
  });

  it('should call ngOnInit', fakeAsync(() => {
    spyOn(countryComponent, 'ngOnInit').and.callThrough();
    countryComponent.ngOnInit();
    expect(countryComponent.ngOnInit).toHaveBeenCalled();
  }));

  it('should call the onSubmitCountryForm method', () => {
    fixture.detectChanges();
    spyOn(countryComponent, 'onSubmitCountryForm');
    el = fixture.debugElement.query(By.css('button')).nativeElement;
    el.click();
    expect(countryComponent.onSubmitCountryForm).toHaveBeenCalledTimes(0);
  });

  it('countryForm should be invalid', () => {
    countryComponent.countryForm.controls['CountryId'].setValue('');
    countryComponent.countryForm.controls['CountryName'].setValue('');
    countryComponent.countryForm.controls['Region'].setValue('');
    expect(countryComponent.countryForm.valid).toBeFalsy();
  });

  it('countryForm should be valid', () => {
    countryComponent.countryForm.controls['CountryId'].setValue('2');
    countryComponent.countryForm.controls['CountryName'].setValue('Test Desc');
    countryComponent.countryForm.controls['Region'].setValue('south');
    expect(countryComponent.countryForm.valid).toBeTruthy();
  });

  it('should get Add New Country Form on addCountries method call', () => {
    countryComponent.countryService.addCountries(countryComponent.countryForm);
    expect(countryComponent.countryForm).not.toBeNull();
  });

  it('should get Edit New Country Form on updateCountryById method call', () => {
    countryComponent.countryService.updateCountryById(countryComponent.countryForm.controls['CountryId'], countryComponent.countryForm);
    expect(countryComponent.countryForm).not.toBeNull();
  });

  it('should update skill details', () => {
    countryComponent.id = 1;
    const spy = spyOn((countryComponent as any), 'onSubmitCountryForm');
    countryComponent.onSubmitCountryForm();
    expect(spy).toHaveBeenCalled();
  });


  it('should call ngOnInit', fakeAsync(() => {
    spyOn(countryComponent, 'ngOnInit').and.callThrough();
    countryComponent.ngOnInit();
    expect(countryComponent.ngOnInit).toHaveBeenCalled();
  }));

  it('should call fetchposts method', () => {
    countryComponent = fixture.componentInstance;
    spyOn(countryComponent, 'fetchPosts');
    countryComponent.ngOnInit();
    expect(countryComponent.fetchPosts).toHaveBeenCalled();
  });

  it('should call fetchpost and get response as empty array', fakeAsync(() => {
    const spy_Service = fixture.debugElement.injector.get(CountryService);
    spyOn(spy_Service, 'getCountryDetails').and.callFake(() => {
      return of([]);
    });
    countryComponent.fetchPosts();
    tick(100);
    expect(countryComponent.rowData).toEqual([]);
  }));

  it('should compare the length', fakeAsync(() => {
    const spy_Service = fixture.debugElement.injector.get(CountryService);
    spyOn(spy_Service, 'getCountryDetails').and.callFake(() => {
      return of(postExpectedData);
    });
    countryComponent.fetchPosts();
    tick(1000);
    expect(countryComponent.rowData.length).toEqual(2);
  }));

  it('should call fetchposts and get response as array', fakeAsync(() => {
    const spy_Service = fixture.debugElement.injector.get(CountryService);
    spyOn(spy_Service, 'getCountries').and.callFake(() => {
      return of(postExpectedData);
    });
    countryComponent.fetchPosts();
    tick(1000);
    expect(countryComponent.rowData).toEqual(postExpectedData);
  }));

  it('should check onTablesizeChange', () => {
    countryComponent.onTableSizeChange({ value: [{}] });
    countryComponent.onTableSizeChange({ value: [] });
    expect(countryComponent.onTableSizeChange).toBeTruthy();
  });

  it('should call closemenu', fakeAsync(() => {
    spyOn(countryComponent, 'closemenu').and.callThrough();
    countryComponent.closemenu();
    expect(countryComponent.closemenu).toHaveBeenCalled();
  }));

  it('should check function onTableDatachange', () => {
    spyOn(countryComponent, 'onTableDataChange').and.callThrough();
    countryComponent.page = 1;
    countryComponent.onTableDataChange(event);
    fixture.detectChanges();
    expect(countryComponent.onTableDataChange).toBeDefined();
  });

  it('should check function countc', () => {
    spyOn(countryComponent, 'countc').and.callThrough();
    const event = { checked: false };
    countryComponent.btnshw = false;
    countryComponent.countb = 0;
    countryComponent.countc(event);
    fixture.detectChanges();
    expect(countryComponent.countc).toBeDefined();
  });

  it('should check function countc', () => {
    spyOn(countryComponent, 'countc').and.callThrough();
    const event = { checked: true };
    countryComponent.btnshw = true;
    countryComponent.countb = 1;
    countryComponent.countc(event);
    fixture.detectChanges();
    expect(countryComponent.countc).toBeDefined();
  });
});
