import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';


@Injectable({
  providedIn: 'root'
})
export class EmployeeTypeService {
  private serverUrl = environment.baseURL;
  private api = 'api';
  private apiEmployeetypeUrl = this.serverUrl + this.api + '/employeetype';
  private getEmployeetypeUrl = this.apiEmployeetypeUrl + '/GetEmployeeType';
  private getEmployeeByNameUrl = this.apiEmployeetypeUrl + '/GetCountryByName?name=';
  private AddEmployeetypeUrl = this.apiEmployeetypeUrl + '/CreateEmployeeType';
  private getEmployeetypeUrlbyName = this.apiEmployeetypeUrl + '/GetEmployeeTypeByName';
  private deleteEmployeetypeUrlbyId = this.apiEmployeetypeUrl +  '/DeleteMultipleEmployeeTypeById';
  private EditEmployeetypeUrlById = this.apiEmployeetypeUrl + '/UpdateEmployeeType';


  constructor(private http: HttpClient) { }

  public getEmployeetypeDetails() {
    return this.http.get(this.getEmployeetypeUrl);

  }

  getEmployeetype(): any {
    return this.http.get(this.getEmployeetypeUrl);
  }

  addEmployeeType(data: any) {
    return this.http.post(this.AddEmployeetypeUrl, data);
  }

  updateEmployeetypeByType(Type: string, Employeetype: any) {
    return this.http.put(this.EditEmployeetypeUrlById + '/' +Type, Employeetype);
  }

  GetEmployeetypeByName(Type: string) {
    return this.http.get(`${this.getEmployeetypeUrlbyName+ `?Type=${Type}`}`);
  }

  deleteEmployeetypeByType(data: any) {
    return this.http.post(this.deleteEmployeetypeUrlbyId,data)
  }

  deleteMultipleEmployeeType(data: any) {
    var options = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
      }),
      body: data
    };
    return this.http.delete(this.deleteEmployeetypeUrlbyId, options);
  }
}


