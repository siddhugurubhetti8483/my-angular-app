import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ProjectAllocationService {
  private serverUrl = environment.baseURL;
  private api = 'api/';
  private getProjectAllocationURL =
    this.serverUrl + this.api + 'ProjectAllocation' + '/GetProjectDetailsByAllocation';
  
  constructor(private http: HttpClient) {}
  getProjectAllocation() {
    return this.http.get<any>(this.getProjectAllocationURL);
  }
}
