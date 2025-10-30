import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private serverUrl = environment.baseURL;
  private api = 'api';
  private apiProjectsUrl = this.serverUrl + this.api + 'Projects';

  private getAllocationDetailsUrl = this.serverUrl + this.api + '/projectallocation' + '/GetActiveProjects';
  private getTaskUrl = this.serverUrl + this.api + '/tasks' ;
  private getTaskUrlById = this.serverUrl + this.api + '/tasks?id=' ;
  private getProjectsUrl = this.apiProjectsUrl + '/getProjects';
  private deleteTasks = this.serverUrl + this.api + '/tasks/';
  private addCreateTaskUrl =  this.serverUrl + this.api + '/tasks/CreateTask';
  private editUpdareTaskUrl =  this.serverUrl + this.api + '/tasks/UpdateTask';
  private getProjects = this.serverUrl + this.api + '/Projects/GetProjects';



  constructor(private http: HttpClient) { }

  public getTaskDetails() {
    return this.http.get<any>(this.getAllocationDetailsUrl);
  }

  getProjectTaskId(id: any) {
    return this.http.get(`${this.getTaskUrlById + `${id}`}`);
  }

  public getAllTask(){
    return this.http.get<any>(this.getTaskUrl);
  }

  onDeleteTaskById(element: any){

    return this.http.delete(`${this.deleteTasks + `${element}`}`)
  }

  addCreateTask(data:any){
    return this.http.post(this.addCreateTaskUrl, data);
  }

  editTask(taskId: any, data: any) {
    return this.http.put(`${this.editUpdareTaskUrl + `/${taskId}`}`, data);
  }

  getProject() {
    return this.http.get(this.getProjects);
  }

}
