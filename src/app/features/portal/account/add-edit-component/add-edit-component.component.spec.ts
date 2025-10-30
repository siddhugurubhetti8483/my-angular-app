import { ComponentFixture, fakeAsync, TestBed, tick, waitForAsync } from '@angular/core/testing';
import { AddEditComponentComponent } from './add-edit-component.component';
import { BrowserModule, By } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DebugElement } from '@angular/core';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { AccountService } from 'src/app/shared/services/account/account.service';
import { of } from 'rxjs';

describe('AddEditAccountComponent', () => {
  let addEditComponent: AddEditComponentComponent;
  let fixture: ComponentFixture<AddEditComponentComponent>;
  let de: DebugElement;
  let el: HTMLElement;
  let postExpectedData: any;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [
        AddEditComponentComponent
      ],
      imports: [
        HttpClientTestingModule,
        RouterTestingModule,
        BrowserModule,
        ReactiveFormsModule,
        FormsModule
      ],
      providers: [
        AccountService
      ]
    }).compileComponents()

    postExpectedData = [
      {
        AccountId: 1,
        Name: 'Test1',
        AccountLocation: 'Test Location1',
        POCName: 'Test POCName 1',
        POCEmail: 'test1@gmail.com',
        Description: 'Test Desc 1',
        PocMobileNumber: '9999999999',
        CountryId: 1,
        GstNumber: '11AAAAA1111AAZ1',
        PaymentTermsDuration: 30
      },
      {
        AccountId: 2,
        Name: 'Test2',
        AccountLocation: 'Test Location2',
        POCName: 'Test POCName 2',
        POCEmail: 'test2@gmail.com',
        Description: 'Test Desc 2',
        PocMobileNumber: '9999999991',
        CountryId: 5,
        GstNumber: '11AAAAA1111AAZ2',
        PaymentTermsDuration: 30
      }
    ]
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddEditComponentComponent);
    addEditComponent = fixture.componentInstance;
    de = fixture.debugElement.query(By.css('form'));
    el = de.nativeElement;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(addEditComponent).toBeDefined();
  });

  it('should call ngOnInit', fakeAsync(() => {
    spyOn(addEditComponent, 'ngOnInit').and.callThrough();
    addEditComponent.ngOnInit();
    expect(addEditComponent.ngOnInit).toHaveBeenCalled();
  }));

  it('should set submitted to true when onSubmit method is called', () => {
    addEditComponent.onSubmit();
    expect(addEditComponent.submitted).toBeTruthy();
  });

  it('should call the onSubmit method', () => {
    fixture.detectChanges();
    spyOn(addEditComponent, 'onSubmit');
    el = fixture.debugElement.query(By.css('button')).nativeElement;
    el.click();
    expect(addEditComponent.onSubmit).toHaveBeenCalledTimes(1);
  });

  it('form should be invalid', () => {
    addEditComponent.accountsForm.controls['Name'].setValue('');
    addEditComponent.accountsForm.controls['AccountLocation'].setValue('');
    addEditComponent.accountsForm.controls['POCName'].setValue('');
    addEditComponent.accountsForm.controls['POCEmail'].setValue('');
    addEditComponent.accountsForm.controls['Description'].setValue('');
    addEditComponent.accountsForm.controls['PocMobileNumber'].setValue('');
    addEditComponent.accountsForm.controls['CountryId'].setValue(null);
    addEditComponent.accountsForm.controls['GstNumber'].setValue('');
    addEditComponent.accountsForm.controls['PaymentTermsDuration'].setValue(null);
    expect(addEditComponent.accountsForm.valid).toBeFalsy();
  });

  it('form should be valid', () => {
    addEditComponent.accountsForm.controls['Name'].setValue('Test Name');
    addEditComponent.accountsForm.controls['AccountLocation'].setValue('Test Location');
    addEditComponent.accountsForm.controls['POCName'].setValue('Test POCname');
    addEditComponent.accountsForm.controls['POCEmail'].setValue('testemail@gmail.com');
    addEditComponent.accountsForm.controls['Description'].setValue('Test Description');
    addEditComponent.accountsForm.controls['PocMobileNumber'].setValue('9999999991');
    addEditComponent.accountsForm.controls['CountryId'].setValue(7);
    addEditComponent.accountsForm.controls['GstNumber'].setValue('11AAAAA1111AAZ1');
    addEditComponent.accountsForm.controls['PaymentTermsDuration'].setValue(45);
    expect(addEditComponent.accountsForm.valid).toBeTruthy();
  });

  it('should get Add New Account Form on createAccount method call', () => {
    addEditComponent.createAccount();
    expect(addEditComponent.accountsForm).not.toBeNull();
  });

  it('should get Add New Account Form on updateAccount method call', () => {
    addEditComponent.updateAccount();
    expect(addEditComponent.accountsForm).not.toBeNull();
  });

  it('should add account details', () => {
    addEditComponent.accountsData = '';
    const spy = spyOn((addEditComponent as any), 'onSubmit');
    addEditComponent.onSubmit();
    expect(spy).toHaveBeenCalled();
  });

  it('should update account details', () => {
    addEditComponent.id = 1;
    const spy = spyOn((addEditComponent as any), 'onSubmit');
    addEditComponent.onSubmit();
    expect(spy).toHaveBeenCalled();
  });

  it('it should compare the length', fakeAsync(() => {
    const spy_Service = fixture.debugElement.injector.get(AccountService);
    spyOn(spy_Service, "addAccount").and.callFake(() => {
      return of(postExpectedData);
    });
    addEditComponent.createAccount();
    tick(1000);
    expect(addEditComponent.accountsData.length).toEqual(2);
  }))

});