import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class AllocateProjectService {
  private serverUrl = environment.baseURL;
  private api = 'api/';
  private getProjectAllocationURL =
    this.serverUrl + this.api + 'ProjectAllocation' + '/GetProjectAllocation';
  
  constructor(private http: HttpClient) {}
  getProjectAllocation() {
    return this.http.get<any>(this.getProjectAllocationURL);
  }
 
}
