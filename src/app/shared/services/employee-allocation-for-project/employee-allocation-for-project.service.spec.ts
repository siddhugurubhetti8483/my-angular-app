import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { environment } from 'src/environments/environment';
import { EmployeeAllocationForProjectService } from './employee-allocation-for-project.service';

describe('EmployeeAllocationForProjectService', () => {
  let employeeAllocationProjectservice: EmployeeAllocationForProjectService;
  let httpController: HttpTestingController;
  let postExpectedData: any;
  let serverUrl = environment.baseURL;
  let api = 'api';
  let getAwailableUrl = serverUrl + api + '/projectallocation' + '/GetAvailableEmployees';

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [EmployeeAllocationForProjectService],
    });
    employeeAllocationProjectservice = TestBed.inject(EmployeeAllocationForProjectService);
    httpController = TestBed.inject(HttpTestingController);
    postExpectedData: [
      {
        EmployeeId: 4,
        EmployeeName: "SAMAR SUYASH SINGH",
        UtilizationPercentage: 23,
        AvailablePercentage: 77,
        Practice: "microsoft",
        Designation: "SOFTWARE DEVELOPER",
        OverallExperience: 5
      },
      {
        EmployeeId: 4,
        EmployeeName: "NITIN SUYASH SINGH",
        UtilizationPercentage: 32,
        AvailablePercentage: 50,
        Practice: "microsoft",
        Designation: "SOFTWARE DEVELOPER",
        OverallExperience: 9
      }]
  });

  it('#getData should use GET Available Employees to retrieve data', () => {
    employeeAllocationProjectservice.getAvailableEmployee().subscribe();
    const testRequest = httpController.expectOne({
      method: 'GET',
      url: getAwailableUrl,
    });
    expect(testRequest.request.method).toEqual('GET');
  });

  it('should throw error', () => {
    let error: any;
    employeeAllocationProjectservice.getAvailableEmployee().subscribe({
      next: () => { },
      error: (err: any) => {
        error = err;
      },
    });
    const req = httpController.expectOne({
      method: 'GET',
      url: getAwailableUrl,
    });
    req.flush('Something went wrong', {
      status: 404,
      statusText: 'Network error',
    });
    expect(error).toBeTruthy();
  });
});
