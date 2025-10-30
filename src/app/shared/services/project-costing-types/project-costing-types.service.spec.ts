import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { environment } from 'src/environments/environment';

import { ProjectCostingTypesService } from './project-costing-types.service';

describe('ProjectCostingTypesService', () => {


  let projectcostingtypesService: ProjectCostingTypesService;
  let httpController: HttpTestingController;
  let postExpectedData: any;
  let serverUrl = environment.baseURL;
  let api = 'api';
  let apiProjectCostingTypesUrl = serverUrl +api + '/ProjectCostingTypes';
  let getProjectCostingTypesUrl = apiProjectCostingTypesUrl + '/GetAllProjectcostingtypes';
  let getProjectCostingTypesByIdUrl = apiProjectCostingTypesUrl + '/ProjectcostingtypesByID';
  let addProjectCostingTypesUrl = apiProjectCostingTypesUrl + '/CreateProjectcostingtypes';
  let editProjectCostingTypesUrl = apiProjectCostingTypesUrl + '/UpdateProjectCostingTypes?id=';


  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [projectcostingtypesService]
    });
    projectcostingtypesService = TestBed.inject(ProjectCostingTypesService);
    httpController = TestBed.inject(HttpTestingController);

    postExpectedData = [
      {

        Name: "Test1",
        Description: "Test1 Desc",
      },
      {

        Name: "Test1",
        Description: "Test1 Desc",
      }
    ]
  });

  it('should be created', () => {
    expect(projectcostingtypesService).toBeTruthy();
  });

  it('#getData should use GET ProjectCosting Type  to retrieve data', () => {
    projectcostingtypesService.getProjectCostingTypes().subscribe();
    const testRequest = httpController.expectOne({
      method: 'GET',
      url: getProjectCostingTypesUrl,
    });
    expect(testRequest.request.method).toEqual('GET');
  });

  it('should throw error', () => {
    let error: any;
    projectcostingtypesService.getProjectCostingTypes().subscribe({
      next: () => { },
      error: (err) => {
        error = err;
      },
    });
    const req = httpController.expectOne({
      method: 'GET',
      url: getProjectCostingTypesUrl,
    });
    req.flush('Something went wrong', {
      status: 404,
      statusText: 'Network error',
    });
    expect(error).toBeTruthy();
  });

  it("should call POST API to create a new object", () => {
    projectcostingtypesService.addProjectCostingTypes(postExpectedData).subscribe();
    let req = httpController.expectOne({ method: "POST", url: addProjectCostingTypesUrl });
    expect(req.request.body).toEqual(postExpectedData);
  });

  it('should pass the correct POST url', () => {
    projectcostingtypesService.addProjectCostingTypes(postExpectedData).subscribe();
    const testRequest = httpController.expectOne({
      method: 'POST',
      url: addProjectCostingTypesUrl,
    });
    expect(testRequest.request.method).toEqual('POST');
  });

  it('post method should throw error', () => {
    let error: any;
    projectcostingtypesService.addProjectCostingTypes(postExpectedData).subscribe({
      next: () => { },
      error: (err) => {
        error = err;
      },
    });
    const req = httpController.expectOne({
      method: 'POST',
      url: addProjectCostingTypesUrl,
    });
    req.flush('Something went wrong', {
      status: 404,
      statusText: 'Network error',
    });
    expect(error).toBeTruthy();
  });

});

