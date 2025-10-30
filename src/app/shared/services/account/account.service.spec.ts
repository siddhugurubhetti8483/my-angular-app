import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { AccountService } from './account.service';

describe('AccountService', () => {
  let getUrl: any = 'https://localhost:7194/api/accounts/GetAccounts';
  let postURL: any = "https://localhost:7194/api/accounts/CreateAccount";
  let putURL: any = "https://localhost:7194/api/accounts/UpdateAccount";
  let dataService: AccountService;
  let httpController: HttpTestingController;
  let postExpectedData: any;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [AccountService]
    });
    dataService = TestBed.inject(AccountService);
    httpController = TestBed.inject(HttpTestingController);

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

  it('should be created', () => {
    expect(dataService).toBeTruthy();
  });

  it('#getData should use GET to retrieve data', () => {
    dataService.getAccounts().subscribe();
    const testRequest = httpController.expectOne({
      method: 'GET',
      url: getUrl,
    });
    expect(testRequest.request.method).toEqual('GET');
  });

  it('should throw error', () => {
    let error: any;
    dataService.getAccounts().subscribe({
      next: (data) => { },
      error: (err) => {
        error = err;
      },
    });
    const req = httpController.expectOne({
      method: 'GET',
      url: getUrl,
    });
    req.flush('Something went wrong', {
      status: 404,
      statusText: 'Network error',
    });
    expect(error).toBeTruthy();
  });

  it("should call POST API to create a new object", () => {
    dataService.addAccount(postExpectedData).subscribe();
    let req = httpController.expectOne({ method: "POST", url: postURL });
    expect(req.request.body).toEqual(postExpectedData);
  });

  it('should pass the correct POST url', () => {
    dataService.addAccount(postExpectedData).subscribe();
    const testRequest = httpController.expectOne({
      method: 'POST',
      url: postURL,
    });
    expect(testRequest.request.method).toEqual('POST');
  });

  it('post method should throw error', () => {
    let error: any;
    dataService.addAccount(postExpectedData).subscribe({
      next: () => { },
      error: (err) => {
        error = err;
      },
    });
    const req = httpController.expectOne({
      method: 'POST',
      url: postURL,
    });
    req.flush('Something went wrong', {
      status: 404,
      statusText: 'Network error',
    });
    expect(error).toBeTruthy();
  });

  it('should call updateAccount and return the updated account from the API', () => {
    const updatedAccount = [{
        AccountId: 2,
        Name: 'Test2 Updated',
        AccountLocation: 'Test Location2 updated',
        POCName: 'Test POCNameUpdated 2',
        POCEmail: 'test2@gmail.com',
        Description: 'Test Desc 2',
        PocMobileNumber: '9999999991',
        CountryId: 5,
        GstNumber: '11AAAAA1111AAZ2',
        PaymentTermsDuration: 30
    }];
    dataService.editAccount(2, updatedAccount).subscribe((data) => {
      expect(data).toEqual(updatedAccount);
    });
    const req = httpController.expectOne({
      method: 'PUT',
      url: putURL + '/2',
    });
    req.flush(updatedAccount);
  });

});
