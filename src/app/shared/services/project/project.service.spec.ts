import { TestBed } from '@angular/core/testing';
import { ProjectService } from './project.service';
import { HttpClientTestingModule, HttpTestingController, } from '@angular/common/http/testing';

describe('ProjectService', () => {
  let getUrl: any = 'https://localhost:7194/api/Projects/getProjects';
  let postURL: any = "https://localhost:7194/api/Projects/AddProject";
  let putURL: any = "https://localhost:7194/api/Projects/EditProject";
  let dataService: ProjectService;
  let httpController: HttpTestingController;
  let projectPostExpectedData: any;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ProjectService],
    });
    dataService = TestBed.inject(ProjectService);
    httpController = TestBed.inject(HttpTestingController);
    projectPostExpectedData = [
      {
        ProjectId: 2,
        Account: "Deloitte",
        ProjectName: "ABC Financials",
        Description: "ABC Financials Description",
        StartDate: "16-12-2021",
        EndDate: "16-12-2021",
        Status: "InProgress",
        ProjectCostingType: "T & M",
        ManagerName: "John Diego",
        Practices: "asdwsas",
        IsDeleted: false,
        CreatedBy: "Samar Patel",
        ModifiedBy: " ",
        CreatedOn: "25-12-2021",
        ModifiedOn: "02-12-2022"
      },
      {
        ProjectId: 3,
        Account: "jkl",
        ProjectName: "jyoi",
        Description: "string",
        StartDate: "23-11-2022",
        EndDate: "23-11-2022",
        Status: "InActive",
        ProjectCostingType: "T & M",
        ManagerName: "abc abc",
        Practices: "Custom App and DevOps Microsoft; Azure Cloud",
        IsDeleted: false,
        CreatedBy: "Vishal Singh",
        ModifiedBy: " ",
        CreatedOn: "18-10-2021",
        ModifiedOn: "01-12-2022"
      },
    ]
  });

  it('should be created', () => {
    expect(dataService).toBeTruthy();
  });

  it('#getData should use GET to retrieve data', () => {
    dataService.project().subscribe();
    const testRequest = httpController.expectOne({
      method: 'GET',
      url: getUrl,
    });
    expect(testRequest.request.method).toEqual('GET');
  });



  it('should throw error', () => {
    let error: any;
    dataService.project().subscribe({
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



  it("should call POST API to create a new project", () => {
    dataService.addProject(projectPostExpectedData).subscribe();
    let req = httpController.expectOne({ method: "POST", url: postURL });
    expect(req.request.body).toEqual(projectPostExpectedData);
  });
  it('should pass the correct POST url for project creation', () => {
    dataService.addProject(projectPostExpectedData).subscribe();
    const testRequest = httpController.expectOne({
      method: 'POST',
      url: postURL,
    });
    expect(testRequest.request.method).toEqual('POST');
  });
  it(' project post method should throw error', () => {
    let error: any;
    dataService.addProject(projectPostExpectedData).subscribe({
      next: (data) => { },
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

  it('should call updateProject and return the updated project from the API', () => {

    let updatedProject1 = [{

      ProjectId: 2,
      Account: "Deloitte",
      ProjectName: "ABC Financials",
      Description: "ABC Financials Description",
      StartDate: "16-12-2021",
      EndDate: "16-12-2021",
      Status: "InProgress",
      ProjectCostingType: "T & M",
      ManagerName: "John Diego",
      Practices: "asdwsas",
      IsDeleted: false,
      CreatedBy: "Samar Patel",
      ModifiedBy: " ",
      CreatedOn: "25-12-2021",
      ModifiedOn: "02-12-2022"
    },]
    dataService.editProject(7, updatedProject1).subscribe((res) => {
    })
    const req = httpController.expectOne({
      method: 'PUT',
      url: putURL + '?projectId=7',
    });

    req.flush(updatedProject1);

  });

});
