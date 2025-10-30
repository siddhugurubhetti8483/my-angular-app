import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  private serverUrl = environment.baseURL;
  private api = 'api';
  private apiEmployeesUrl = this.serverUrl + this.api + '/employees';
  private apiManagersUrl = this.apiEmployeesUrl + '/GetManagers';
  private apiEmployeeTypesUrl = this.serverUrl + this.api + '/employeetype';
  private apiSkillSetsUrl = this.serverUrl + this.api + '/skillsets';
  private apiSubPracticesUrl = this.serverUrl + this.api + '/subpractices';
  private apiLocationsUrl = this.serverUrl + 'GetLocation';
  private addEmployeeUrl = this.apiEmployeesUrl + '/CreateEmployee';
  private editEmployeeUrl = this.apiEmployeesUrl + '/UpdateEmployee';
  private countEmployeeUrl = this.apiEmployeesUrl + '/EmployeeCount';
  private apiDesignationsUrl = this.apiEmployeesUrl + '/GetDesignations';
  private getEmployeeTypeUrl = this.apiEmployeeTypesUrl + '/GetEmployeeType';
  private getSkillSetsUrl = this.apiSkillSetsUrl + '/GetSkillSets';
  private getSubPracticesUrl = this.apiSubPracticesUrl + '/GetSubPractices';
  private deleteEmployeeURL =this.serverUrl + this.api + '/employees/DeleteEmployeesById' ;
  constructor(private http: HttpClient) {}

  addEmployee(params: any) {
    return this.http.post(this.addEmployeeUrl, params);
  }
  editEmployee(id: number, params: any) {
    return this.http.put(`${this.editEmployeeUrl + `/${id}`}`, params);
  }
  getEmployees() {
    return this.http.get(this.apiEmployeesUrl);
  }
  getManagers() {
    return this.http.get(this.apiManagersUrl);
  }
  getEmployeeById(id: number) {
    return this.http.get(`${this.apiEmployeesUrl + `/${id}`}`);
  }
  getEmployeeCount() {
    return this.http.get<any>(this.countEmployeeUrl);
  }
  getEmployeeType() {
    return this.http.get(this.getEmployeeTypeUrl);
  }
  getSkills() {
    return this.http.get(this.getSkillSetsUrl);
  }
  getSubPractices() {
    return this.http.get(this.getSubPracticesUrl);
  }
  getLocations() {
    return this.http.get(this.apiLocationsUrl);
  }
  getDesignation() {
    return this.http.get(this.apiDesignationsUrl);
  }
  deleteEmployee(data:any) {
    var options = {
       headers: new HttpHeaders({
         'Content-Type': 'application/json',
       }), 
       body:data  
     };
   return this.http.delete(this.deleteEmployeeURL, options);
   }
}
