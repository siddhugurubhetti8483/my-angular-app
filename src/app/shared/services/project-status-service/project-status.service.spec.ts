import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { environment } from 'src/environments/environment';

import { ProjectStatusService } from './project-status.service';

describe('ProjectStatusService', () => {
  let projectStatusservice: ProjectStatusService;
  let serverUrl = environment.baseURL;
  let api = 'api';
  let apiProjectStatusUrl = serverUrl + api + '/projectstatus';
  let getProjectStatusUrl = apiProjectStatusUrl + '/GetProjectStatus';
  let addProjectStatusUrl = apiProjectStatusUrl + '/AddProjectStatus';
  let editProjectStatusUrl = apiProjectStatusUrl + '/UpdateProjectStatus/';
  let getProjectStatubyId = apiProjectStatusUrl + '/GetProjectStatus/';
  let deleteProjectStatusUrl = apiProjectStatusUrl + '/DeleteProjectsById?Id=';
  let httpController: HttpTestingController;
  let postExpectedData: any;
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ProjectStatusService]
    });
    projectStatusservice = TestBed.inject(ProjectStatusService);
    httpController = TestBed.inject(HttpTestingController);
    postExpectedData = [
      {
        statusId: 1,
        status: "Active",
       
       
      },
      {
        statusId: 2,
        status: "InProgress",
        
        
      },
    ]
  });

  it('should be created', () => {
    expect(projectStatusservice).toBeTruthy();
  });
 it('#getData should use GET to retrieve data', () => {
    projectStatusservice.getProjectstatus().subscribe();
    const testRequest = httpController.expectOne({
      method: 'GET',
      url: getProjectStatusUrl,
    });
    expect(testRequest.request.method).toEqual('GET');
  });

  it('should throw error', () => {
    let error: any;
    projectStatusservice.getProjectstatus().subscribe({
      next: (data:any) => { },
      error: (err:any) => {
        error = err;
      },
    });
    const req = httpController.expectOne({
      method: 'GET',
      url: getProjectStatusUrl,
    });
    req.flush('Something went wrong', {
      status: 404,
      statusText: 'Network error',
    });
    expect(error).toBeTruthy();
  });

  it("should call POST API to create a new object", () => {
    projectStatusservice.addProjectStatus(postExpectedData).subscribe();
    let req = httpController.expectOne({ method: "POST", url: addProjectStatusUrl });
    expect(req.request.body).toEqual(postExpectedData);
  });

  it('should pass the correct POST url', () => {
    projectStatusservice.addProjectStatus(postExpectedData).subscribe();
    const testRequest = httpController.expectOne({
      method: 'POST',
      url: addProjectStatusUrl,
    });
    expect(testRequest.request.method).toEqual('POST');
  });

  it('post method should throw error', () => {
    let error: any;
    projectStatusservice.addProjectStatus(postExpectedData).subscribe({
      next: () => { },
      error: (err) => {
        error = err;
      },
    });
    const req = httpController.expectOne({
      method: 'POST',
      url: addProjectStatusUrl,
    });
    req.flush('Something went wrong', {
      status: 404,
      statusText: 'Network error',
    });
    expect(error).toBeTruthy();
  });

  it('should call updateAccount and return the updated account from the API', () => {
    const updatedSkillSet = [{
      skill_Id: 2,
      skillName: "Test2 Updated",
      description: "Test2 Desc Updated",
      practiceId: 2
    }];
    projectStatusservice.editProjectStatus(2, updatedSkillSet).subscribe((data) => {
      expect(data).toEqual(updatedSkillSet);
    });
    const req = httpController.expectOne({
      method: 'PUT',
      url: editProjectStatusUrl + '2',
    });
    req.flush(updatedSkillSet);
  });

});
