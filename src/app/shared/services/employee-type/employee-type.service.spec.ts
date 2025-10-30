


import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { EmployeeTypeService } from 'src/app/shared/services/employee-type/employee-type.service';
import { environment } from 'src/environments/environment';




  describe('EmployeeTypeServices', () => {
    let employeeTypeServices: EmployeeTypeService;
    let httpController: HttpTestingController;
    let postExpectedData: any;
    let serverUrl = environment.baseURL;
    let api = 'api';
    let apiEmployeeTypeUrl = serverUrl + api + '/employeetype';
    let getEmployeeTypeUrl = apiEmployeeTypeUrl + '/GetEmployeeType';
    let addEmployeeTypeUrl = apiEmployeeTypeUrl + '/CreateEmployeeType';
    let editEmployeeTypeUrl =serverUrl + api + '/Employeetype/UpdateEmployeetype?Id=2';


    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        // providers: [employeeTypeServices]
      });
      employeeTypeServices = TestBed.inject(EmployeeTypeService);
      httpController = TestBed.inject(HttpTestingController);
    });

    postExpectedData = [
      {
        "EmployeeTypeId": 46,
        "Type": "EmployeeTypeAdding",
        "CreatedBy": " ",
        "ModifiedBy": " ",
        "IsDeleted": false,
        "CreatedById": 1,
        "ModifiedById": null,
        "CreatedOn": "2022-12-09T09:11:02.46",
        "ModifiedOn": null,
        "Ids": null
      },
      {
        "EmployeeTypeId": 47,
        "Type": "Mater Data",
        "CreatedBy": " ",
        "ModifiedBy": " ",
        "IsDeleted": false,
        "CreatedById": 1,
        "ModifiedById": null,
        "CreatedOn": "2022-12-09T10:04:19.437",
        "ModifiedOn": null,
        "Ids": null
      }];

    it('should be created', () => {
      expect(employeeTypeServices).toBeTruthy();
    });

    it('#getData should retrieve all employee type details', () => {
      employeeTypeServices.getEmployeetype().subscribe();
      console.log("employeeTypeServices ",employeeTypeServices)
      const testRequest = httpController.expectOne({
        method: 'GET',
        url: getEmployeeTypeUrl,
      });
      console.log("71")
      expect(testRequest.request.method).toEqual('GET');
    });

  it('should throw error', () => {
    let error: any;
    employeeTypeServices.getEmployeetype().subscribe({
      next: () => { },
      error: (err: any) => {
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

  it("should call POST API to create a new object", () => {
    employeeTypeServices.addEmployeeType(postExpectedData).subscribe();
    let req = httpController.expectOne({ method: "POST", url: addEmployeeTypeUrl });
    expect(req.request.body).toEqual(postExpectedData);
  });

  it('should pass the correct POST url', () => {
    employeeTypeServices.addEmployeeType(postExpectedData).subscribe();
    const testRequest = httpController.expectOne({
      method: 'POST',
      url: addEmployeeTypeUrl,
    });
    console.log("testRequest ",testRequest)
    expect(testRequest.request.method).toEqual('POST');
  });

  it('post method should throw error', () => {
    let error: any;
    employeeTypeServices.addEmployeeType(postExpectedData).subscribe({
      next: () => { },
      error: (err) => {
        error = err;
      },
    });
    const req = httpController.expectOne({
      method: 'POST',
      url: addEmployeeTypeUrl,
    });
    req.flush('Something went wrong', {
      status: 404,
      statusText: 'Network error',
    });
    expect(error).toBeTruthy();
  });

  it('should call updategetEmployeeType and return the updated getEmployeeType from the API', () => {
    const updategetEmployeeType = [{
      EmployeeType: "Test2 Updated",
    }];
    employeeTypeServices.updateEmployeetypeByType("2", updategetEmployeeType).subscribe((type) => {
      expect(type).toEqual(updategetEmployeeType);
    });
    const req = httpController.expectOne({
      method: 'PUT',
      url: editEmployeeTypeUrl,
    });
    req.flush(updategetEmployeeType);
  });
});


