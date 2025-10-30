import { TestBed } from '@angular/core/testing';
import {
  HttpClientTestingModule,
  HttpTestingController,
} from '@angular/common/http/testing';
import { EmployeeallocationService } from './employee-allocation.service';

describe('EmployeeAllocationService', () => {
  let service: EmployeeallocationService;
  let getUrl: any = 'https://localhost:7194/api/EmployeeAllocation/GetEmployeeAllocation';
  let dataService: EmployeeallocationService;
  let httpController: HttpTestingController;
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [EmployeeallocationService],
    });
    dataService = TestBed.inject(EmployeeallocationService);
    httpController = TestBed.inject(HttpTestingController);
  });

  it('should be created', () => {
    expect(dataService).toBeTruthy();
  });

  it('#getData should use GET to retrieve data', () => {
    dataService.getEmployeeAllocation().subscribe();
    const testRequest = httpController.expectOne({
      method: 'GET',
      url: getUrl,
    });
    expect(testRequest.request.method).toEqual('GET');
  });

  it('should throw error', () => {
    let error: any;
    dataService.getEmployeeAllocation().subscribe({
      next: (data) => {},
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
  
});