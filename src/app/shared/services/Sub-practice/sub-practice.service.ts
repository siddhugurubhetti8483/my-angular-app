import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class SubPracticeService {
  private serverUrl = environment.baseURL;
  private api = 'api';
  private apiSubPracticesUrl = this.serverUrl + this.api + '/subpractices'; 
  private addSubPracticesUrl = this.apiSubPracticesUrl + '/AddSubPractice';
  private editSubPracticesUrl = this.apiSubPracticesUrl + '/UpdateSubPractices';
  private getSubPracticesByIdUrl = this.apiSubPracticesUrl + '/GetSubPractices';
  private getSubPracticesUrl = this.apiSubPracticesUrl + '/GetSubPractices';
  private deleteSubPracticesUrl=this.apiSubPracticesUrl+'/DeleteMultipleSubPractices'
  constructor(private http: HttpClient) {}
  addSubPractices(data: any) {
    return this.http.post(this.addSubPracticesUrl, data);
  }
  editSubPractices(id: number, account: any) {
    return this.http.put(`${this.editSubPracticesUrl + `/${id}`}`, account);
  }
  getSubPracticesById(id: any) {
    return this.http.get(`${this.getSubPracticesByIdUrl + `/${id}`}`);
  }
  getSubPractices() {
    return this.http.get(this.getSubPracticesUrl);
  }
  deleteSubPractices(data:any) {
    var options = {
       headers: new HttpHeaders({
         'Content-Type': 'application/json',
       }), 
       body:data  
     };
   return this.http.delete(this.deleteSubPracticesUrl, options);
   }
}

