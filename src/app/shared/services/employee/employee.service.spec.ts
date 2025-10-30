import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { EmployeeService } from './employee.service';

describe('EmployeeService', () => {
  let getEmployeeUrl: any = 'https://localhost:7194/api/employees';
  let getEmployeeTypeUrl: any = 'https://localhost:7194/api/employeetype/GetEmployeeType';
  let getSkillsUrl: any = 'https://localhost:7194/api/skillsets/GetSkillSets';
  let getLocationsUrl: any = 'https://localhost:7194/GetLocation';
  let getSubPracticesUrl: any = 'https://localhost:7194/api/subpractices/GetSubPractices';
  let postEmployeeURL: any = "https://localhost:7194/api/employees/CreateEmployee";
  let putEmployeeURL: any = "https://localhost:7194/api/employees/UpdateEmployee";
  let employeeService: EmployeeService;
  let httpController: HttpTestingController;
  let postExpectedData: any;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [EmployeeService]
    });
    employeeService = TestBed.inject(EmployeeService);
    httpController = TestBed.inject(HttpTestingController);

    postExpectedData = [
      {
        EmployeeId: 1,
        Title: 'Mr',
        FirstName: 'Fname1',
        MiddleName: 'Mname1',
        LastName: 'Lname1',
        DateofBirth: '1999-11-09T08:26:11.408Z',
        CountryofBirth: 'India',
        Gender: 'Male',
        MaritalStatus: 'Single',
        DateofMarriage: '2022-11-09T08:26:11.408Z',
        PersonalEmail: 'personalEmail1@test.com',
        ContactNumber: '9999999999',
        DateofJoining: '2022-11-09T08:26:11.408Z',
        EmployeeCode: 'NVS001',
        OfficialEmail: 'officialEmail1@test.com',
        EmployeeTypeId: 2,
        RevisedLocationId: 2,
        Designation: 'Software Engineer',
        OverallExperience: 2,
        Skill_Id: 10,
        ReportingManagerId: 1,
        HighestEducation: 'B.E.',
        EmploymentStatus: true,
        RelievingDate: '2022-11-09T08:26:11.408Z',
        SubPracticeId: 2,
        IsEngineering: true,
        IsNextAssignmentIdentified: true,
        NextAssignmentName: 'TestAssignment1',
        NextAssignmentStartDate: '2022-11-09T08:26:11.408Z'
      },
      {
        EmployeeId: 2,
        Title: 'Mr',
        FirstName: 'Fname2',
        MiddleName: 'Mname2',
        LastName: 'Lname2',
        DateofBirth: '2000-09-09T08:26:11.408Z',
        CountryofBirth: 'India',
        Gender: 'Male',
        MaritalStatus: 'Single',
        DateofMarriage: '',
        PersonalEmail: 'personalEmail1@test.com',
        ContactNumber: '9999999998',
        DateofJoining: '2019-11-09T08:26:11.408Z',
        EmployeeCode: 'NVS002',
        OfficialEmail: 'officialEmail2@test.com',
        EmployeeTypeId: 2,
        RevisedLocationId: 2,
        Designation: 'Software Engineer',
        OverallExperience: 2,
        Skill_Id: 10,
        ReportingManagerId: 1,
        HighestEducation: 'B.E.',
        EmploymentStatus: true,
        RelievingDate: '2022-11-09T08:26:11.408Z',
        SubPracticeId: 2,
        IsEngineering: true,
        IsNextAssignmentIdentified: true,
        NextAssignmentName: 'TestAssignment2',
        NextAssignmentStartDate: '2022-11-09T08:26:11.408Z'
      }
    ]
  });

  it('employee service should be created', () => {
    expect(employeeService).toBeTruthy();
  });

  it('getEmployee method should use GET API to retrieve employees data', () => {
    employeeService.getEmployees().subscribe();
    const testRequest = httpController.expectOne({
      method: 'GET',
      url: getEmployeeUrl,
    });
    expect(testRequest.request.method).toEqual('GET');
  });

  it('getEmployee method should throw error', () => {
    let error: any;
    employeeService.getEmployees().subscribe({
      next: (data) => { },
      error: (err) => {
        error = err;
      },
    });
    const req = httpController.expectOne({
      method: 'GET',
      url: getEmployeeUrl,
    });
    req.flush('Something went wrong', {
      status: 404,
      statusText: 'Network error',
    });
    expect(error).toBeTruthy();
  });

  it('getEmployeeType method should use GET EmployeeType API to retrieve employees type data', () => {
    employeeService.getEmployeeType().subscribe();
    const testRequest = httpController.expectOne({
      method: 'GET',
      url: getEmployeeTypeUrl,
    });
    expect(testRequest.request.method).toEqual('GET');
  });

  it('getEmployeeType method should throw error', () => {
    let error: any;
    employeeService.getEmployeeType().subscribe({
      next: (data) => { },
      error: (err) => {
        error = err;
      },
    });
    const req = httpController.expectOne({
      method: 'GET',
      url: getEmployeeTypeUrl,
    });
    req.flush('Something went wrong', {
      status: 404,
      statusText: 'Network error',
    });
    expect(error).toBeTruthy();
  });

  it('getSkills method should use GET EmployeeType API to retrieve employees type data', () => {
    employeeService.getSkills().subscribe();
    const testRequest = httpController.expectOne({
      method: 'GET',
      url: getSkillsUrl,
    });
    expect(testRequest.request.method).toEqual('GET');
  });

  it('getSkills method should throw error', () => {
    let error: any;
    employeeService.getSkills().subscribe({
      next: (data) => { },
      error: (err) => {
        error = err;
      },
    });
    const req = httpController.expectOne({
      method: 'GET',
      url: getSkillsUrl,
    });
    req.flush('Something went wrong', {
      status: 404,
      statusText: 'Network error',
    });
    expect(error).toBeTruthy();
  });

  it('getLocations method should use GET EmployeeType API to retrieve employees type data', () => {
    employeeService.getLocations().subscribe();
    const testRequest = httpController.expectOne({
      method: 'GET',
      url: getLocationsUrl,
    });
    expect(testRequest.request.method).toEqual('GET');
  });

  it('getSubPractices method should throw error', () => {
    let error: any;
    employeeService.getSubPractices().subscribe({
      next: (data) => { },
      error: (err) => {
        error = err;
      },
    });
    const req = httpController.expectOne({
      method: 'GET',
      url: getSubPracticesUrl,
    });
    req.flush('Something went wrong', {
      status: 404,
      statusText: 'Network error',
    });
    expect(error).toBeTruthy();
  });

  it('getSubPractices method should use GET EmployeeType API to retrieve employees type data', () => {
    employeeService.getSubPractices().subscribe();
    const testRequest = httpController.expectOne({
      method: 'GET',
      url: getSubPracticesUrl,
    });
    expect(testRequest.request.method).toEqual('GET');
  });

  it('getLocations method should throw error', () => {
    let error: any;
    employeeService.getLocations().subscribe({
      next: (data) => { },
      error: (err) => {
        error = err;
      },
    });
    const req = httpController.expectOne({
      method: 'GET',
      url: getLocationsUrl,
    });
    req.flush('Something went wrong', {
      status: 404,
      statusText: 'Network error',
    });
    expect(error).toBeTruthy();
  });

  it('should call POST Employee API to create a new employee', () => {
    employeeService.addEmployee(postExpectedData).subscribe();
    let req = httpController.expectOne({ method: "POST", url: postEmployeeURL });
    expect(req.request.body).toEqual(postExpectedData);
  });

  it('should pass the correct POST Employee url', () => {
    employeeService.addEmployee(postExpectedData).subscribe();
    const testRequest = httpController.expectOne({
      method: 'POST',
      url: postEmployeeURL,
    });
    expect(testRequest.request.method).toEqual('POST');
  });

  it('addEmployee method should throw error', () => {
    let error: any;
    employeeService.addEmployee(postExpectedData).subscribe({
      next: () => { },
      error: (err) => {
        error = err;
      },
    });
    const req = httpController.expectOne({
      method: 'POST',
      url: postEmployeeURL,
    });
    req.flush('Something went wrong', {
      status: 404,
      statusText: 'Network error',
    });
    expect(error).toBeTruthy();
  });

  it('should call editEmployee method and return the updated employee from the API', () => {
    const updatedEmployee = [{
      EmployeeId: 2,
      Title: 'Mr',
      FirstName: 'Fname1 updated',
      MiddleName: 'Mname1',
      LastName: 'Lname1 updated',
      DateofBirth: '1999-11-09',
      CountryofBirth: 'India',
      Gender: 'Male',
      MaritalStatus: 'Single',
      DateofMarriage: '2022-11-09',
      PersonalEmail: 'personalEmail1@test.com',
      ContactNumber: '9999999999',
      DateofJoining: '2022-11-09T08:26:11.408Z',
      EmployeeCode: 'NVS001',
      OfficialEmail: 'officialEmail1@test.com',
      EmployeeTypeId: 2,
      RevisedLocationId: 2,
      Designation: 'Software Engineer',
      OverallExperience: 2,
      Skill_Id: 10,
      ReportingManagerId: 1,
      HighestEducation: 'B.E.',
      EmploymentStatus: true,
      RelievingDate: '2022-11-09T08:26:11.408Z',
      SubPracticeId: 2,
      IsEngineering: true,
      IsNextAssignmentIdentified: true,
      NextAssignmentName: 'TestAssignment1',
      NextAssignmentStartDate: '2022-11-09T08:26:11.408Z'
    }];
    employeeService.editEmployee(2, updatedEmployee).subscribe((data) => {
      expect(data).toEqual(updatedEmployee);
    });
    const req = httpController.expectOne({
      method: 'PUT',
      url: putEmployeeURL + '/2',
    });
    req.flush(updatedEmployee);
  });

  it('should throw error', () => {
    let error: any;
   employeeService.getEmployees().subscribe({
      next: (data) => {},
      error: (err) => {
        error = err;
      },
    });
    const req = httpController.expectOne({
      method: 'GET',
      url: getEmployeeUrl,
    });
    req.flush('Something went wrong', {
      status: 404,
      statusText: 'Network error',
    });
    expect(error).toBeTruthy();
  });
});