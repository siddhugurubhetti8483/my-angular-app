import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class AllocateProjectService {
  private serverUrl = environment.baseURL;
  private api = 'api/';
  private getEmployeeAllocationURL =
    this.serverUrl + this.api + 'EmployeeAllocation' + '/GetEmployeeAllocation';
  private createEmployeeAllocationURL =
    this.serverUrl + this.api + 'EmployeeAllocation' + '/AddEmployeeAllocation';
  constructor(private http: HttpClient) {}
  getEmployeeAllocation() {
    return this.http.get<any>(this.getEmployeeAllocationURL);
  }
  addEmployeeAllocation(param: any) {
    return this.http.post(this.createEmployeeAllocationURL, param);
  }
}
