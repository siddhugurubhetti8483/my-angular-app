import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class PracticesService {
  private serverUrl = environment.baseURL;
  private api = 'api';
  private apiPracticesUrl = this.serverUrl + this.api + '/practices';
  private getPracticesUrl = this.apiPracticesUrl + '/GetPractices';
  private getPracticesHeadDeatails = this.apiPracticesUrl + '/GetPracticeHead';
  private updatePractices = this.apiPracticesUrl + '/updatePractice';
  private createPractice = this.apiPracticesUrl + '/CreatePractice';
  private deletePractice = this.apiPracticesUrl + '/DeletePractices/';
  private deleteMultiplePractice = this.apiPracticesUrl + '/DeleteMulitplePracticeById';

  constructor(private http: HttpClient) { }

  getPracticesDetails(): any {
    return this.http.get(this.getPracticesUrl);
  }
  getPracticesHeadDeatils(): any {
    return this.http.get(this.getPracticesHeadDeatails);
  }
  onUpdatePractices(practices: any) {
    return this.http.put(`${this.updatePractices}`, practices);
  }
  onCreatePractices(newPractice: any): any {
    return this.http.post(this.createPractice, newPractice)
  }
  onDeletePracticesById(element: any){
    return this.http.delete(`${this.deletePractice}`, element)
  }

  deletePraticeMultiple(data: any) {
    var options = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
      }),
      body: data
    };
    return this.http.delete(this.deleteMultiplePractice, options);
  }
}
