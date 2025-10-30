import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ProjectCostingTypesService {
  private serverUrl = environment.baseURL;
  private api = 'api';
  private apiProjectCostingTypesUrl = this.serverUrl + this.api + '/projectcostingtypes';
  private getProjectCostingTypesUrl = this.apiProjectCostingTypesUrl + '/GetAllProjectcostingtypes';
  private getProjectCostingTypesByNameUrl = this.apiProjectCostingTypesUrl + '/ProjectcostingtypesByName';
  private addProjectCostingTypesUrl = this.apiProjectCostingTypesUrl + '/CreateProjectcostingtypes';
  private editProjectCostingTypesUrl = this.apiProjectCostingTypesUrl + '/UpdateProjectcostingtypes/';
  private deleteProjectCostingTypesUrl = this.apiProjectCostingTypesUrl + '/MultipleDeleteProjectcostingtypes';
  private getProjectCostingTypesByIdUrl = this.apiProjectCostingTypesUrl + '/ProjectcostingtypesByID?id='
  constructor(private http: HttpClient) { }
  getProjectCostingTypes(){
    return this.http.get(this.getProjectCostingTypesUrl);
  }
  getProjectCostingTypesByName(Name: any) {
    return this.http.get(`${this.getProjectCostingTypesUrl + `${Name}`}`);
  }
  addProjectCostingTypes(data: any) {
    return this.http.post(this.addProjectCostingTypesUrl, data);
  }
  editProjectCostingTypes(name: number, ProjectCostingTypes: any) {
    return this.http.put(`${this.editProjectCostingTypesUrl + `${name}`}`, ProjectCostingTypes);
  }
  getProjectCostingTypesById(id: any) {
    return this.http.get(`${this.getProjectCostingTypesByIdUrl + `${id}`}`);
  }
  deleteProjectCostingTypes(data: any) {
    var options = {
      headers: new HttpHeaders({
      'Content-Type': 'application/json',
      }),
      body: data

    };
    return this.http.delete(this.deleteProjectCostingTypesUrl, options);
  }
}

