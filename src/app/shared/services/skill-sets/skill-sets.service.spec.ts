import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { SkillSetsService } from './skill-sets.service';
import { environment } from 'src/environments/environment';

describe('SkillSetsService', () => {
  let skillSetService: SkillSetsService;
  let httpController: HttpTestingController;
  let postExpectedData: any;
  let serverUrl = environment.baseURL;
  let api = 'api';
  let apiSkillSetsUrl = serverUrl + api + '/skillsets';
  let getSkillSetsUrl = apiSkillSetsUrl + '/GetSkillSets';
  let getSkillSetsByIdUrl = apiSkillSetsUrl + '/GetSkillSetsById?id=';
  let addSkillSetsUrl = apiSkillSetsUrl + '/AddSkillSet';
  let editSkillSetsUrl = apiSkillSetsUrl + '/UpdateSkillSet?id=';

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [SkillSetsService]
    });
    skillSetService = TestBed.inject(SkillSetsService);
    httpController = TestBed.inject(HttpTestingController);

    postExpectedData = [
      {
        Skill_Id: 1,
        SkillName: "Test1",
        Description: "Test1 Desc",
        PracticeId: 1
      },
      {
        Skill_Id: 2,
        SkillName: "Test2",
        Description: "Test2 Desc",
        PracticeId: 2
      }
    ]
  });

  it('should be created', () => {
    expect(skillSetService).toBeTruthy();
  });

  it('#getData should use GET Skill sets to retrieve data', () => {
    skillSetService.getSkillSets().subscribe();
    const testRequest = httpController.expectOne({
      method: 'GET',
      url: getSkillSetsUrl,
    });
    expect(testRequest.request.method).toEqual('GET');
  });

  it('should throw error', () => {
    let error: any;
    skillSetService.getSkillSets().subscribe({
      next: () => { },
      error: (err) => {
        error = err;
      },
    });
    const req = httpController.expectOne({
      method: 'GET',
      url: getSkillSetsUrl,
    });
    req.flush('Something went wrong', {
      status: 404,
      statusText: 'Network error',
    });
    expect(error).toBeTruthy();
  });

  it("should call POST API to create a new object", () => {
    skillSetService.addSkillSet(postExpectedData).subscribe();
    let req = httpController.expectOne({ method: "POST", url: addSkillSetsUrl });
    expect(req.request.body).toEqual(postExpectedData);
  });

  it('should pass the correct POST url', () => {
    skillSetService.addSkillSet(postExpectedData).subscribe();
    const testRequest = httpController.expectOne({
      method: 'POST',
      url: addSkillSetsUrl,
    });
    expect(testRequest.request.method).toEqual('POST');
  });

  it('post method should throw error', () => {
    let error: any;
    skillSetService.addSkillSet(postExpectedData).subscribe({
      next: () => { },
      error: (err) => {
        error = err;
      },
    });
    const req = httpController.expectOne({
      method: 'POST',
      url: addSkillSetsUrl,
    });
    req.flush('Something went wrong', {
      status: 404,
      statusText: 'Network error',
    });
    expect(error).toBeTruthy();
  });

  it('should call updateSkills and return the updated skills from the API', () => {
    const updatedSkillSet = [{
      Skill_Id: 2,
      SkillName: "Test2 Updated",
      Description: "Test2 Desc Updated",
      PracticeId: 2
    }];
    skillSetService.editSkillSet(2, updatedSkillSet).subscribe((data) => {
      expect(data).toEqual(updatedSkillSet);
    });
    const req = httpController.expectOne({
      method: 'PUT',
      url: editSkillSetsUrl + '2',
    });
    req.flush(updatedSkillSet);
  });

});
