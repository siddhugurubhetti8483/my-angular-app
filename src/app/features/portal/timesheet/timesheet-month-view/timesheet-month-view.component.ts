import { Component,TemplateRef, OnInit } from '@angular/core';
import { TimesheetService } from 'src/app/shared/services/time-sheet/time-sheet.service';
import { BsModalService, BsModalRef } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
interface TimesheetEntry {
  date: string;
  taskName: string;
  projectName: string;
  employementStatus: boolean;
  sprint_number: string;
  description: string;
  hours: string;
  isBillable: boolean;
  taskID: string;
  projectID: string;
}
@Component({
  selector: 'app-timesheet-month-view',
  templateUrl: './timesheet-month-view.component.html',
  styleUrls: ['./timesheet-month-view.component.css']
})
export class TimesheetMonthViewComponent implements OnInit {
  jsonData: any;
  filteredData: any[];
  monthLabel: string;
  modalRef: BsModalRef;
  selectedDate: Date;
  times: string[] = ['12 AM', '1 AM', '2 AM', '3 AM', '4 AM', '5 AM', '6 AM', '7 AM', '8 AM', '9 AM', '10 AM', '11 AM', '12 PM', '1 PM', '2 PM', '3 PM', '4 PM', '5 PM', '6 PM', '7 PM', '8 PM', '9 PM', '10 PM', '11 PM'];
  TimeSheetId = 0;
  daysOfWeek: string[] = [ 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday','Sunday'];
  currentDay: Date | null = null;
  getProject: any;
  tasks: any;
  enteryID: any;
  taskData: any;
  parentData: any;
  dates: string[] = this.assignCurrentWeek();
  ewTimeSheetId: any;
  weeks: Date[][] = []; // Array of weeks in the month
  timesheetData: (TimesheetEntry | null)[][] = [];
  constructor(
    private service: TimesheetService,
    private modalService: BsModalService,
    private toastr: ToastrService
  ) {}

  ngOnInit() {
    this.selectedDate = this.getCurrentDateFormatted();
    this.getTimesheetEntries();
    this.monthLabel = this.getMonthLabel(this.getCurrentDateFormatted());
    this.assignWeeksToMonths();
  }
  getCurrentDateFormatted(): Date {
    return new Date();
  }
  getTimesheetEntries() {
    this.service.getTimesheetEntries().subscribe((result: any) => {
      this.filteredData = result;
      this.jsonData = this.convertData(this.filteredData);
      console.log(result);
    });
  }
  assignCurrentWeek(): string[] {
    const currentDate = new Date();
    const currentDayOfWeek = currentDate.getDay();
    const startDate = new Date(currentDate);
    startDate.setDate(currentDate.getDate() - currentDayOfWeek);
    const newDates: string[] = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date(startDate);
      date.setDate(startDate.getDate() + i);
      const formattedDate = `${date.getDate()} ${new Intl.DateTimeFormat('en-US', { month: 'short' }).format(date)}`;
      newDates.push(formattedDate);
    }
    return newDates;
  }
  getDayOfWeek(date: string): string {
    const dayIndex = (new Date(date).getDay() + 6) % 7;
    return this.daysOfWeek[dayIndex];
  }
  changeDates(change: number) {
    const currentDate = new Date(this.selectedDate);
    currentDate.setMonth(currentDate.getMonth() + change);
    this.selectedDate = currentDate;
    this.monthLabel = this.getMonthLabel(this.selectedDate);
    this.getTimesheetEntries(); // Update the timesheet entries for the new selected date
    this.assignWeeksToMonths();
  }

  getMonthLabel(date: Date): string {
    const monthNames = [
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December'
    ];
    const month = monthNames[date.getMonth()];
    const year = date.getFullYear();
    return `${month} ${year}`;
  }

  openCreateTaskModal(template: any, weekDate: Date) {
    this.taskData = {
      date: weekDate,
      taskName: '',
      taskDescription: ''
    };
    this.modalRef = this.modalService.show(template);
  }

  submitTimesheet() {
    // Implement the logic to submit the timesheet
  }

  assignWeeksToMonths(): void {
    const monthLabelParts = this.monthLabel.split(' ');
    const month = monthLabelParts[0]; // Extract the month name
    const year = parseInt(monthLabelParts[1]); // Extract the year and convert it to a number
  
    const firstDayOfMonth = new Date(year, this.getMonthIndex(month), 1);
    const lastDayOfMonth = new Date(year, this.getMonthIndex(month) + 1, 0);
  
    this.weeks = []; // Clear the existing weeks array
  
    let currentWeek: Date[] = [];
    let currentDate = new Date(firstDayOfMonth); // Create a new Date object to avoid modifying the original date
  
    // Add fillers for previous days before the first day of the month
    for (let i = 0; i < currentDate.getDay(); i++) {
      currentWeek.push(null);
    }
  
    while (currentDate <= lastDayOfMonth) {
      currentWeek.push(new Date(currentDate)); // Create a new Date object for each day and push it to the current week
  
      if (currentDate.getDay() === 6) {
        // Saturday is the last day of the week, so start a new week
        this.weeks.push(currentWeek);
        currentWeek = [];
      }
  
      currentDate.setDate(currentDate.getDate() + 1); // Move to the next day
    }
  
    // Add fillers for remaining days after the last day of the month
    for (let i = currentDate.getDay(); i < 7; i++) {
      currentWeek.push(null);
    }
  
    // Push the last week to the weeks array
    this.weeks.push(currentWeek);
  }
  
  
  getMonthIndex(month: string): number {
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    return monthNames.findIndex((m) => m.toLowerCase() === month.toLowerCase());
  }
  
  onClose() {
    this.modalRef.hide();
  }

  addTask(task: any) {
    // Add the task to the timesheet data
    this.filteredData.push(this.taskData);
    this.jsonData = this.convertData(this.filteredData);
    this.modalRef.hide();
  }

  getDetails(day: any, updateData: any, template: TemplateRef<any>) {
    localStorage.removeItem("selectedDate")
    this.currentDay = day;
    this.parentData = updateData;
    this.modalRef = this.modalService.show(template);
  }

  deleteTask(event: any, date: Date, timesheetData: any, template: any) {
    // Implement the logic to delete a task
  }

  confirm() {
    // Implement the confirm logic
  }

  decline() {
    // Implement the decline logic
  }

  getProjectName(projectId: string): string | undefined {
    const project = this.getProject?.find((p: any) => p.ProjectId == projectId);
    return project ? project.ProjectName : undefined;
  }
  getTaskName(TaskId: string): string | undefined {
    const project = this.tasks?.find((p: any) => p.TaskId == TaskId);
    return project ? project.Name : undefined;
  }

  getProjects() {
    if (this.getProject == undefined) {
      this.service
        .getProject()
        .subscribe((data) => {
          this.getProject = data;
        }, (error => {
          this.toastr.error('Error!', error.error.Message);
        }));
    }

  }
  getTasks() {
    if (this.tasks == undefined) {
      this.service.getTasks().subscribe(
        (data) => {
          this.tasks = data;
        },
        (error) => {
          this.toastr.error('Error!', error.error.Message);
        }
      );
    }
  }

  convertData(existingData: any) {
    return existingData.map((entry: any, index: any) => {
      const id = entry.TimeSheetEntryId.toString();
      this.enteryID = entry.TimeSheetId;
      if (entry.TimeSheetId != 0) {
        this.TimeSheetId = entry.TimeSheetId;
      }
      const TimeSheetId = this.TimeSheetId;
      this.ewTimeSheetId = this.TimeSheetId;
      const day = entry.Day;
      const taskName = entry.TaskId;
      const projectName = entry.ProjectId;
      const projectID = this.getProjectName(entry.ProjectId);
      const taskID = this.getTaskName(entry.TaskId);
      const time = entry.StartTime ? new Date(entry.StartTime).toLocaleTimeString([], { hour: 'numeric' }).replace(/^0/, '') : ' ';
      const duration = entry.Durations + 'h ' + (entry.HoursWorked * 60).toString().padStart(2, '0') + 'm';
      const date = entry.EndTime ? new Date(entry.EndTime).toLocaleDateString('en-GB', { day: 'numeric', month: 'numeric', year: 'numeric' }).replace(/\//g, '-') : '';
      const isBillable = entry.IsBillable;
      const employementStatus = entry.isBillable;
      const sprint_number = entry.WeekNo;
      const description = entry.description;
      const hours = entry.HoursWorked + 'h';
      return {
        id,
        day,
        time,
        taskName,
        taskID,
        projectID,
        projectName,
        TimeSheetId,
        duration,
        date,
        isBillable,
        employementStatus,
        sprint_number,
        description,
        hours
      };
    });
  }
}
