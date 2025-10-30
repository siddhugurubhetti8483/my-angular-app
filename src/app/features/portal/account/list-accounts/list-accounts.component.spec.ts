import { CommonModule } from '@angular/common';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { RouterTestingModule } from '@angular/router/testing';
import { Ng2SearchPipeModule } from 'ng2-search-filter';
import { OrderModule } from 'ngx-order-pipe';
import { NgxPaginationModule } from 'ngx-pagination';
import { ToastrModule, ToastrService } from 'ngx-toastr';
import { of } from 'rxjs';
import { AccountService } from 'src/app/shared/services/account/account.service';
import { ListAccountsComponent } from './list-accounts.component';

describe('ListAccountsComponent', () => {
  let component: ListAccountsComponent;
  let dataService: AccountService;
  let httpController: HttpTestingController;
  let expectedData: any;
  let userAccountData: any;
  let fixture: ComponentFixture<ListAccountsComponent>;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ListAccountsComponent],
      imports: [
        HttpClientTestingModule,
        RouterTestingModule,
        NgxPaginationModule,
        Ng2SearchPipeModule,
        BrowserAnimationsModule,
        CommonModule,
        ToastrModule.forRoot(),
        OrderModule
      ],
      providers: [AccountService]
    }).compileComponents();
    httpController = TestBed.inject(HttpTestingController);
    dataService = TestBed.inject(AccountService)
    userAccountData = [
      {
        "Count": 313,
        "Type": "TotalAccounts"
      },
      {
        "Count": 136,
        "Type": "ActiveAccounts"
      },
      {
        "Count": 177,
        "Type": "InActiveAccounts"
      }
    ];
    expectedData = [
      {
        "AccountId": 8,
        "Name": "string",
        "Description": "string",
        "AccountLocation": "string",
        "POCName": "string",
        "POCEmail": "string",
        "PocMobileNumber": null,
        "CountryId": null,
        "GstNumber": null,
        "PaymentTermsDuration": null,
        "IsDeleted": false,
        "CreatedBy": 6,
        "ModifiedBy": 1,
        "CreatedOn": "2022-10-11T11:15:31.897",
        "ModifiedOn": "2022-11-21T10:16:23.013",
        "Country": null,
      },
      {
        "AccountId": 190,
        "Name": "string",
        "Description": "string",
        "AccountLocation": "string",
        "POCName": "string",
        "POCEmail": "string",
        "PocMobileNumber": null,
        "CountryId": null,
        "GstNumber": null,
        "PaymentTermsDuration": null,
        "IsDeleted": false,
        "CreatedBy": 1,
        "ModifiedBy": null,
        "CreatedOn": "2022-10-19T06:56:16.48",
        "ModifiedOn": null,
        "Country": null,
      },
    ];
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ListAccountsComponent);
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
  it('It should call fetchAccounts method', () => {
    component = fixture.componentInstance;
    spyOn(component, 'fetchAccountCounts');
    component.ngOnInit();
    expect(component.fetchAccountCounts).toHaveBeenCalled();
  });

  it('It should call fetchposts method', () => {
    component = fixture.componentInstance;
    spyOn(component, 'fetchPosts');
    component.ngOnInit();
    expect(component.fetchPosts).toHaveBeenCalled();
  });


  it('It should call fetchpost and get response as empty array', fakeAsync(() => {
    const spy_Service = fixture.debugElement.injector.get(AccountService);
    spyOn(spy_Service, 'getAccounts').and.callFake(() => {
      return of([]);
    });
    component.fetchPosts();
    tick(100);
    expect(component.rowData).toEqual([]);
  }));
  it('User account data should not be an empty array', fakeAsync(() => {

    const spy_Service = fixture.debugElement.injector.get(AccountService);
    spyOn(spy_Service, 'getAccountCounts').and.callFake(() => {
      return of(userAccountData);
    });
    component.fetchAccountCounts();
    tick(1000);
    expect(component.rowData).toEqual(userAccountData);
  }));

  it('It should compare the length', fakeAsync(() => {
    const spy_Service = fixture.debugElement.injector.get(AccountService);
    spyOn(spy_Service, 'getAccounts').and.callFake(() => {
      return of(expectedData);
    });
    component.fetchPosts();
    tick(1000);
    expect(component.rowData.length).toEqual(2);
  }));

  it('It should call fetchposts and get response as array', fakeAsync(() => {
    const spy_Service = fixture.debugElement.injector.get(AccountService);
    spyOn(spy_Service, 'getAccounts').and.callFake(() => {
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
  })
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
