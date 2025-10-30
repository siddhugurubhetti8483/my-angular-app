import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ProjectService {
  private serverUrl = environment.baseURL;
  private api = 'api/';
  private apiProjectsUrl = this.serverUrl + this.api + 'Projects';
  private apiPracticeUrl = this.serverUrl + this.api + 'practices';
  private apiProjectStatusUrl = this.serverUrl + this.api + 'projectstatus';
  private apiProjectCostingTypeUrl = this.serverUrl + this.api + 'projectcostingtypes';
  private getEmployeeUrl = this.serverUrl + this.api + 'employees';
  private getProjectsUrl = this.apiProjectsUrl + '/getProjects';
  private addProjectUrl = this.apiProjectsUrl + '/AddProject';
  private editProjectUrl = this.apiProjectsUrl + '/EditProject';
  private countProjectsUrl = this.apiProjectsUrl + '/GetProjectsCounts';
  private getProjectbyId = this.apiProjectsUrl + '/GetProjectByProjectId?projectId=';
  private deleteProjectUrl = this.serverUrl + this.api + 'Projects/deleteByProjectIds';
  private getPracticesUrl = this.apiPracticeUrl + '/GetPractices';
  private getProjectStatusUrl = this.apiProjectStatusUrl + '/GetProjectStatus';
  private getProjectCostingTypeUrl = this.apiProjectCostingTypeUrl + '/GetAllProjectcostingtypes';
  private getLastSequenseurl = this.serverUrl + this.api + 'employees/GetLastSequence';

  
  

  constructor(private http: HttpClient) { }
  project() {
    return this.http.get(this.getProjectsUrl);
  }
  addProject(data: any) {
    return this.http.post(this.addProjectUrl, data);
  }
  editProject(id: number, projects: any) {
    return this.http.put(`${this.editProjectUrl + `?ProjectId=${id}`}`, projects);

  }
  getProjectById(id: any) {
    return this.http.get(`${this.getProjectbyId + `${id}`}`);
  }
  getProjectCounts() {
    return this.http.get<any>(this.countProjectsUrl);
  }
  getProjectDetails(): any {
    return this.http.get(this.getProjectsUrl);
  }
  getPracticeDetails(): any {
    return this.http.get(this.getPracticesUrl);
  }
  getProjectCostingDetails(): any {
    return this.http.get(this.getProjectCostingTypeUrl);
  }
  getProjectStatusDetails(): any {
    return this.http.get(this.getProjectStatusUrl);
  }
  getEmployeeDetails(): any {
    return this.http.get(this.getEmployeeUrl);
  }
  deleteProject(data: any) {

    var options = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
      }),
      body: data
    };
    return this.http.delete(this.deleteProjectUrl, options);

  }
 
  getLastSequense(): any {
    return this.http.get(this.getLastSequenseurl);
  }
  

}


