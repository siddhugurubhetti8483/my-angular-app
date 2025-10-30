import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class TimesheetService {
  private serverUrl = environment.baseURL;
  private api = 'api/';
  private apiTimesheetUrl = this.serverUrl + this.api + 'timeSheet/'+'GetSubmitted';
  private apiSubmittedTimesheetUrl = this.serverUrl + this.api + 'timeSheet/'+'GetSubmitted';
  private apiRejectedTimesheetUrl = this.serverUrl + this.api + 'timeSheet/'+'GetRejected';
  private apiApproveByManagerTimesheetUrl = this.serverUrl + this.api + 'timeSheet/'+'GetApproveByManager';
  private apiApproveByClientTimesheetUrl = this.serverUrl + this.api + 'timeSheet/'+'GetApproveByClient';

  private apiUpdateTimesheetUrl =  this.serverUrl + this.api + 'timeSheetEntry/UpdateTimeSheetEntry';
  private approveTimesheetManager = this.serverUrl + this.api + 'TimesheetApprovalManager';
  private approveTimesheetClient = this.serverUrl + this.api + 'TimesheetApprovalClient';
  private rejectTimesheetManager = this.serverUrl + this.api + 'TimesheetRejectManager';
  private deleteTimesheetManager =  this.serverUrl + this.api + 'timeSheetEntry';
  private apiTimesheetUrlId =  this.serverUrl + this.api + 'timeSheetEntry';
  private apiAddTimesheetUrl =  this.serverUrl + this.api + 'timeSheetEntry/CreateTimeSheetEntry';
  private getTimesheetEntry =  this.serverUrl + this.api + 'timeSheetEntry';
  private getTask =  this.serverUrl + this.api + 'tasks';
  private getProjects = this.serverUrl + this.api + 'Projects/GetProjects';
  private submitTimesheet = this.serverUrl + this.api + 'timeSheet/SubmitTimeSheet';
  private UpdateTimeSheetEntry = this.serverUrl + this.api + 'timeSheetEntry/UpdateTimeSheetEntry';
  private apiAddSubmitTimeSheetUrl =  this.serverUrl + this.api + 'timeSheet/SubmitTimeSheet';
  private apiAddApprovedManagertUrl =  this.serverUrl + this.api + 'timeSheet/ApproveTimeSheetByManager';
  private apiAddApprovedClientUrl =  this.serverUrl + this.api + 'timeSheet/ApproveTimeSheetByClient';
  private apiAddRejectUrl =  this.serverUrl + this.api + 'timeSheet/RejectTimeSheet';
  private apiGeneratingInvoiceUrl =  this.serverUrl + this.api + 'timeSheet/GenerateBillingInvoice';
  private getProjectbyEmployeeId = this.serverUrl + this.api + 'projectallocation/GetAllocatedProjectsByEmployee';
  private getTimesheetByEmployeeId = this.serverUrl + this.api + 'timeSheetEntry/TimeSheetEntryByEmployeeId';




  constructor(private http: HttpClient) { }

  getTimesheetEntries() {
    return this.http.get(this.getTimesheetEntry);
  }

  getProject() {
    return this.http.get(this.getProjects);
  }

  getTasks() {
    return this.http.get(this.getTask);
  }
  getTimesheets() {
    return this.http.get(this.apiTimesheetUrl);
  }

  getSubmittedTimesheets() {
    return this.http.get(this.apiSubmittedTimesheetUrl);
  }
  getRejectedTimesheets() {
    return this.http.get(this.apiRejectedTimesheetUrl);
  }
  getApproveByManagerTimesheets() {
    return this.http.get(this.apiApproveByManagerTimesheetUrl);
  }
  getApprovebyClientTimesheets() {
    return this.http.get(this.apiApproveByClientTimesheetUrl);
  }

  addTimesheet(data: any) {
    return this.http.post(this.apiAddTimesheetUrl, data);
  }
  submittimesheet(data: any) {
    return this.http.post(this.submitTimesheet, data);
  }
  updateTimesheetUrl(id: number, timesheets: any) {
    return this.http.put(`${this.apiUpdateTimesheetUrl + `/${id}`}`, timesheets);
  }
  getTimesheetByemployeeId(id: number) {
    return this.http.get(`${this.getTimesheetByEmployeeId + `/${id}`}`);
  }
  
  getTimesheetById(id: number) {
    return this.http.get(`${this.apiTimesheetUrlId + `/${id}`}`);
  }
  UpdateTimeSheetEntery(timeSheetId: number, timesheets: any) {
    return this.http.put(`${this.UpdateTimeSheetEntry + `/${timeSheetId}`}`, timesheets);
  }

  approveTimesheet(timeSheetId: number, timesheets: any) {
    return this.http.put(`${this.approveTimesheetManager + `?TimesheetId=${timeSheetId}`}`, timesheets);
  }
  approveTimesheetByClient(timeSheetId: number, timesheets: any) {
    return this.http.put(`${this.approveTimesheetClient + `?TimesheetId=${timeSheetId}`}`, timesheets);
  }
  rejectTimesheet(timeSheetId: number, timesheets: any) {
    return this.http.put(`${this.rejectTimesheetManager + `?TimesheetId=${timeSheetId}`}`, timesheets);
  }


  deleteTimesheet(data: any) {
    var options = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
      }),
      body: data
    };
    console.log(options)
    return this.http.delete(this.deleteTimesheetManager + '/' + data);
  }

  addSubmitTimeSheet(data:any){
    return this.http.post(this.apiAddSubmitTimeSheetUrl, data);
  }

  addApprovedTimeSheetManager(data:any){
    return this.http.post(this.apiAddApprovedManagertUrl, data);
  }

  addApprovedTimeSheetClient(data:any){
    return this.http.post(this.apiAddApprovedClientUrl, data);
  }

  addReject(data:any){
    return this.http.post(this.apiAddRejectUrl, data);
  }

  onGenerteInvoice(data:any){
    return this.http.post(this.apiGeneratingInvoiceUrl, data);

  }

  getprojectbyEmployeeid(employeeId: number,) {
    return this.http.get(`${this.getProjectbyEmployeeId + `?id=${employeeId}`}`);

  }
}
