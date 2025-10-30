import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ProjectStatusService {
  private serverUrl = environment.baseURL;
  private api = 'api';
  private apiProjectStatusUrl = this.serverUrl + this.api + '/projectstatus';
  private getProjectStatusUrl = this.apiProjectStatusUrl + '/GetProjectStatus';
  private addProjectStatusUrl = this.apiProjectStatusUrl + '/AddProjectStatus';
  private editProjectStatusUrl = this.apiProjectStatusUrl + '/UpdateProjectStatus/';
  private getProjectStatubyId = this.apiProjectStatusUrl + '/GetProjectStatus/';
  private deleteProjectStatusUrl = this.apiProjectStatusUrl + '/DeleteProjectStatus'
  constructor(private http: HttpClient) { }

  getProjectstatus(): any {
    return this.http.get(this.getProjectStatusUrl);
  }
  addProjectStatus(data: any) {
    return this.http.post(this.addProjectStatusUrl, data);
  }
  editProjectStatus(id: number, projects: any) {
    return this.http.put(`${this.editProjectStatusUrl + `${id}`}`, projects);

  }
  getProjectStatuById(id: any) {
    return this.http.get(`${this.getProjectStatubyId + `${id}`}`);
  }
  deleteProjectStatus(data:any) {
    var options = {
       headers: new HttpHeaders({
         'Content-Type': 'application/json',
       }), 
       body:data  
     };
   return this.http.delete(this.deleteProjectStatusUrl, options);
   }
}
