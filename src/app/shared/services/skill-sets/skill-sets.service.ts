import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class SkillSetsService {
  private serverUrl = environment.baseURL;
  private api = 'api';
  private apiSkillSetsUrl = this.serverUrl + this.api + '/skillsets';
  private getSkillSetsUrl = this.apiSkillSetsUrl + '/GetSkillSets';
  private getSkillSetsByIdUrl = this.apiSkillSetsUrl + '/GetSkillSetsById?id=';
  private addSkillSetsUrl = this.apiSkillSetsUrl + '/AddSkillSet';
  private editSkillSetsUrl = this.apiSkillSetsUrl + '/UpdateSkillSet?id=';
  private deleteSkillSetsUrl = this.apiSkillSetsUrl + '/DeleteSkillSetsByID';
  constructor(private http: HttpClient) { }

  getSkillSets() {
    return this.http.get(this.getSkillSetsUrl);
  }
  getSkillSetById(id: any) {
    return this.http.get(`${this.getSkillSetsByIdUrl + `${id}`}`);
  }
  addSkillSet(skill: any) {
    return this.http.post(this.addSkillSetsUrl, skill);
  }
  editSkillSet(id: number, skills: any) {
    return this.http.put(`${this.editSkillSetsUrl + `${id}`}`, skills);
  }
  deleteSkillSet(data: any) {
    var options = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
      }),
      body: data
    };
    return this.http.delete(this.deleteSkillSetsUrl, options);
  }
}
