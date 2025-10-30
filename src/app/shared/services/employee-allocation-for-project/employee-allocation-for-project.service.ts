import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class EmployeeAllocationForProjectService {
  private serverUrl = environment.baseURL;
  private api = 'api';
  private getAllocationDetailsUrl = this.serverUrl + this.api + '/projectallocation' + '/GetActiveProjects';
  private getAllocateEmployeeUrl = this.serverUrl + this.api + '/projectallocation' + '/GetProjectAllocationToEmp';
  private getAwailableUrl = this.serverUrl + this.api + '/projectallocation' + '/GetAvailableEmployees';
  private getAllocatedeUrl = this.serverUrl + this.api + '/projectallocation' + '/GetProjectAllocationToEmp?id=';
  private AddUrl = this.serverUrl + this.api + '/projectallocation' + '/AddUpdateAllocationDetails';

  constructor(private http: HttpClient) { }
  public getAllocationDetails() {
    return this.http.get<any>(this.getAllocationDetailsUrl);
  }
  public getAvailableEmployee() {
    return this.http.get<any>(this.getAwailableUrl);
  }
  public getAllocatedEmployee(Id: number) {

    return this.http.get<any>(this.getAllocatedeUrl + Id);
  }
  public postAddSubmit(data: any) {
    return this.http.post<any>(this.AddUrl, data);
  }
}
