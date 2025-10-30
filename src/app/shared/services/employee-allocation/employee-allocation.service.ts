
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
@Injectable({
  providedIn: 'root',
})
export class EmployeeallocationService {
  public serverUrl = environment.baseURL;
  public api = 'api/';
  public EmployeeAllocationURL = this.serverUrl + this.api + 'EmployeeAllocation' ;
  public getEmployeeAllocationURL = this.serverUrl + this.api + 'EmployeeAllocation' + '/GetEmployeeAllocation';
  public createEmployeeAllocationURL = this.serverUrl + this.api + 'EmployeeAllocation' + '/AddEmployeeAllocation';
  public deleteEmployeeAllocationURL = this.serverUrl + this.api + 'EmployeeAllocation'+'/deleteEmployeeAllocationById' ;
  public getAllocatedEmpCountsURL =  this.serverUrl + this.api + 'EmployeeAllocation'+ '/GetEmployeesCountsAllocations';

  constructor(private http: HttpClient) {}
  getEmployeeAllocation() {
    return this.http.get<any>(this.getEmployeeAllocationURL);
  }
  addEmployeeAllocation(param: any) {
    return this.http.post(this.createEmployeeAllocationURL, param);
  }
  getEmployeeAllocationById(id: any) {
    return this.http.get(`${this.EmployeeAllocationURL + `/${id}`}`);
  }
  getAllocatedEMpCounts() {
    return this.http.get<any>(this.getAllocatedEmpCountsURL);
  }
  deleteEmployeeAllocation(data:any) {
    var options = {
        headers: new HttpHeaders({
          'Content-Type': 'application/json',
        }), 
        body:data  
      };
    return this.http.delete(this.deleteEmployeeAllocationURL, options);
  }
}