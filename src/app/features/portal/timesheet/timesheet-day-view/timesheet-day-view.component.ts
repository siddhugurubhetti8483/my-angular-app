import { DatePipe } from '@angular/common';
import { Component, OnInit, TemplateRef, AfterViewInit, HostListener } from '@angular/core';
import { BsModalService, BsModalRef } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
import { TaskService } from 'src/app/shared/services/task/task.service';
import { TimesheetService } from 'src/app/shared/services/time-sheet/time-sheet.service';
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
  minutes: string;
}

@Component({
  selector: 'app-timesheet-day-view',
  templateUrl: './timesheet-day-view.component.html',
  styleUrls: ['./timesheet-day-view.component.css'], providers: [DatePipe]
})
export class TimesheetDayViewComponent implements OnInit {
  message: any;
  idToBeDeleted: any;
  enteryID: any
  daysOfWeek: string[] = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  hoursOfWeek: string[] = [];
  times: string[] = ['12 AM', '1 AM', '2 AM', '3 AM', '4 AM', '5 AM', '6 AM', '7 AM', '8 AM', '9 AM', '10 AM', '11 AM', '12 PM', '1 PM', '2 PM', '3 PM', '4 PM', '5 PM', '6 PM', '7 PM', '8 PM', '9 PM', '10 PM', '11 PM'];
  totalhrs: string[] = ['25h 30m', '25h 30m', '25h 30m', '25h 30m', '25h 30m', '25h 30m', '25h 30m'];
  // dates: string[] = ['7 May', '8 May', '9 May', '10 May', '11 May', '12 May', '13 May'];
  getProject: any;
  tasks: any;
  dates: string[] = this.assignCurrentWeek();
  weeks: Date[][] = []; // Array of weeks in the month
  modalRef: BsModalRef | undefined;
  // timesheetData: { [date: string]: TimesheetEntry[] } = {};
  showCreateTaskModal = false;
  currentDay: Date | null = null;
  totalTimesheetHours = 0;
  constructor(private modalService: BsModalService,
    public taskService: TaskService,
    private service: TimesheetService, private datePipe: DatePipe,
    private toastr: ToastrService,) { }
  timesheetData: (TimesheetEntry | null)[][] = [];
  dialogRef: any;
  jsonData: any;
  output: any;
  ewTimeSheetId: any;
  parentData: any;
  updatedFilterdEntries: any;
  filteredData: any;
  formattedStartDate: any;
  formattedEndDate: any;
  TimeSheetId = 0;
  rangeStartDate: any;
  rangeEndDate: any;
  TimeSheetIdData: any;
  dataManger: any;
  hoursPart: any;
  minutesPart: any;
  totalCalulatedhours = [0, 0, 0, 0, 0, 0, 0];
  employeeIdToFilter: any = localStorage.getItem('EmployeeId');
  projectSummaries: any = [];
  formattedDateWithInternation: any;
  dateRangeDisplay: any;
  ngOnInit() {
    this.message = "Delete Record"
    this.getProjects();
    this.getTasks();
    this.rangeStartDate = new Date(this.dates[0]);
    this.rangeEndDate = new Date(this.dates[this.dates.length - 1]);
    this.rangeStartDate.setFullYear(new Date().getFullYear());
    this.rangeEndDate.setFullYear(new Date().getFullYear());
    const getFilteredData = new Promise((resolve, reject) => {
      this.service.getTimesheetByemployeeId(this.employeeIdToFilter).subscribe((result: any) => {
        this.getProjects();
        this.getTasks();
        setTimeout(() => {
          this.filteredData = result.filter((entry: any) => entry.EmployeeId == this.employeeIdToFilter);
          if (this.filteredData) {
            this.jsonData = this.convertData(this.filteredData);
            resolve(this.jsonData);
          }
        }, 100);

      }, (error: any) => {
        reject(error);
      });

    });
    this.dateRangeDisplay = `${new Intl.DateTimeFormat('en-US', {
      day: 'numeric',
      month: 'short',
    }).format(this.rangeStartDate)} → ${new Intl.DateTimeFormat('en-US', {
      day: 'numeric',
      month: 'short',
    }).format(this.rangeEndDate)}`;
    getFilteredData.then((jsonData) => {
      this.jsonData = jsonData;
      this.getdatawithdates();
    }).catch((error) => {
    });
    // this.fetchEmployees();

  }



  calculateProjectSummaries() {
    const projectMap = new Map<any, any>();
    const projectDetails: any[] = [];
    this.projectSummaries = [];

    this.taskService.getProject().subscribe((result: any) => {
      this.dataManger = result;
      this.jsonData.forEach((item: any) => {
        const project_id = item.projectName || 0;
        const match = this.dataManger.find((project: any) => project.ProjectId == project_id);
        if (match) {
          item.ProjectName = match.ProjectName;
          item.ManagerName = match.ManagerName;
        }
      });

      setTimeout(() => {
        for (const project of this.jsonData) {
          const dateParts = project.date.split("-");
          const projectDate = new Date(
            parseInt(dateParts[2]),
            parseInt(dateParts[1]) - 1,
            parseInt(dateParts[0])
          );

          if (projectDate >= this.rangeStartDate && projectDate <= this.rangeEndDate) {
            // Calculate project details
            const projectId = project.projectName;
            const managerName = project.ManagerName;
            const hours = project.hours;
            const projectName = project.ProjectName;
            const totalHours = project.hours;
            const hoursPart = Math.floor(totalHours);
            const minutesPart = Math.round((totalHours - hoursPart) * 60);
            const TimeSheetId = project.TimeSheetId;
            const HoursWorked = project.hours;
            const HourlyRate = 0;
            const ApprovedByManager = true;
            const ApprovedByClient = true;
            const Rejected = true;
            const Remarks = '';
            const StatusHistory = '';
            const FromDate = this.rangeStartDate;
            const ToDate = this.rangeEndDate;
            const SubmmittedDate = new Date();
            const TotalAmount = '' || 0;
            // Find the existing project in projectDetails
            const existingProject = projectDetails.find((p) => p.projectId === projectId);
            if (existingProject) {
              // If the project exists, update the project hours
              existingProject.projectHours += hours;
            } else {
              // If the project doesn't exist, add a new project to projectDetails
              projectDetails.push({
                projectId: projectId,
                projectManager: managerName,
                projectHours: hours,
                projectName: projectName,
                hoursPart: hoursPart,
                minutesPart: minutesPart,
                totalHours,
                managerName,
                TimeSheetId,
                HoursWorked,
                HourlyRate,
                ApprovedByManager,
                ApprovedByClient,
                Rejected,
                Remarks,
                TotalAmount,
                StatusHistory,
                FromDate,
                ToDate,
                SubmmittedDate,
              });
            }
          }
        }

        for (let index = 0; index < projectDetails.length; index++) {
          const project = projectDetails[index];
          const projectId = project.projectId;
          const existingProjectIndex = this.projectSummaries.findIndex((p: any) => p.projectId === projectId);
          if (existingProjectIndex !== -1) {
            // If the project already exists in projectSummaries, add the hours to the existing project
            this.projectSummaries[existingProjectIndex].projectHours += project.projectHours;
          } else {
            // If the project doesn't exist, add it to projectSummaries
            const totalHours = project.projectHours;
            const hoursPart = Math.floor(totalHours);
            this.hoursPart = hoursPart;
            const minutesPart = Math.round((totalHours - hoursPart) * 60);
            this.minutesPart = minutesPart;

            this.projectSummaries.push({
              projectId: projectId,
              projectManager: project.projectManager,
              projectHours: project.projectHours,
              projectName: project.projectName,
              hoursPart: hoursPart,
              minutesPart: minutesPart,
            });
          }
        }

        for (let index = 0; index < projectDetails.length; index++) {
          this.service.addSubmitTimeSheet(projectDetails[index]).subscribe((result: any) => {
          });
        }
      },100);
    });

  }

  submitTimesheetBtnClick() {
    this.calculateProjectSummaries()
  }

  makeAPICallsForArray(array: any[]) {
    array.forEach(item => {
      if (item.TimeSheetEntryId !== 0) {
        this.service.UpdateTimeSheetEntery(item.TimeSheetEntryId, item).subscribe((report: any) => {
        });
      }
    });
  }
  fetchEmployees(): void {
    let resport = this.service.getTimesheetEntries();
    resport.subscribe((report: any) => {
    });
  }
  getdatawithdates() {
    this.totalCalulatedhours = [0, 0, 0, 0, 0, 0, 0];
    for (let i = 0; i < this.dates.length; i++) {
      this.timesheetData[i] = [];
      if (this.jsonData != undefined) {
        const matchingEntries = this.jsonData?.filter((entry: any) =>
          this.formatDate(entry.date) === this.formatDay(this.dates[i])

        );
        if (matchingEntries.length > 0) {
          for (let entry of matchingEntries) {
            this.timesheetData[i].push(entry);
            this.calculateHoursbyDay(entry.date, entry.hours);
          }
        }
      }
    }
    this.totalTimesheetHours = this.totalCalulatedhours.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
  }

  formatDay(dateString: string): string {
    const [first, second] = dateString.split(' ');
    const isDayMonthFormat = /^\d{1,2}$/.test(first);
    const day = isDayMonthFormat ? first : second;
    const month = isDayMonthFormat ? second : first;
    const formattedMonth = this.getMonthNumber(month);
    const currentDate = new Date();
    const year = currentDate.getFullYear();
    const formattedDay = day.length === 1 ? `0${day}` : day; // Add leading zero if day is single digit
    return `${formattedDay}-${formattedMonth}-${year}`;
}

  getMonthNumber(month: string): string {
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const monthIndex = monthNames.findIndex(name => name === month) + 1;
    return monthIndex.toString().padStart(2, '0');
  }

  formatDate(dateString: string): string {
    const [day, month, year] = dateString.split('-');
    return `${day}-${month}-${year}`;
  }
  createNewTask(task: TimesheetEntry) {
    // Handle task creation logic...
  }
  openCreateTaskModal(template: TemplateRef<any>, dated: any) {
    if (dated) {
      this.currentDay = dated;
      const formattedDate: any = this.datePipe.transform(this.currentDay, 'dd-MM-yyyy');
      localStorage.setItem("selectedDate", formattedDate)
    }
    this.modalRef = this.modalService.show(template);

  }

  closeCreateTaskModal() {
    this.modalRef?.hide();
    this.currentDay = null;
  }

  getDetails(day: any, updateData: any, template: TemplateRef<any>) {
    console.log("updateData",updateData)
    localStorage.removeItem("selectedDate")
     localStorage.setItem("upateDate",updateData.date)
    this.currentDay = day;
    this.parentData = updateData;
    this.modalRef = this.modalService.show(template);
  }
  addTask(task: any) {
  }
  onClose() {
    localStorage.removeItem("selectedDate")
    location.reload(); this.modalRef?.hide();
  }
  getTasksByDay(day: any): TimesheetEntry[] {
    const dayKey: any = day.toISOString();
    const entries: (TimesheetEntry | null)[] = this.timesheetData[dayKey] || [];
    return entries.filter(entry => entry != null) as TimesheetEntry[];
  }
  changeDates(direction: number) {
    const options: Intl.DateTimeFormatOptions = {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    };

    const options1: Intl.DateTimeFormatOptions = {
      day: 'numeric',
      month: 'short',
    };

    // Parse the current start and end dates
    const startDate = new Date(this.dates[0]);
    const endDate = new Date(this.dates[this.dates.length - 1]);
    // Calculate the new start and end dates based on the direction
    startDate.setDate(startDate.getDate() + direction);
    endDate.setDate(endDate.getDate() + direction);
    // Format the dates in the desired format
    this.formattedStartDate = startDate;
    this.formattedEndDate = endDate;
    this.rangeStartDate = this.formattedStartDate;
    this.rangeEndDate = this.formattedEndDate;
    // Generate the new dates array
    console.log("this.formattedStartDate", this.formattedStartDate)
    console.log("this.formattedEndDate", this.formattedEndDate)
    const newDates: string[] = [];
    for (let date = new Date(startDate); date <= endDate; date.setDate(date.getDate() + 1)) {
      newDates.push(date.toLocaleDateString('en-GB', options));
    }
    // Update the dates array and the display
    this.dates = newDates;
    console.log(" this.dates:", this.dates)
    const dateRangeDisplay = `${this.formattedStartDate.toLocaleDateString('en-US', options1)} → ${this.formattedEndDate.toLocaleDateString('en-US', options1)}`;
    console.log("dateRangeDisplay", dateRangeDisplay)
    const button = document.querySelector('.displayInline button[data-testid="date_picker_dropdown_target"]');
    if (button) {
      button.innerHTML = `<span aria-hidden="true" class="fa fa-calendar" style="margin-right: 11px;"></span> <span>${dateRangeDisplay}</span>`;
    }
    this.getdatawithdates()
  }
  assignCurrentWeek(): string[] {
    const currentDate = new Date();
    const currentDayOfWeek = currentDate.getDay();
    const startDate = new Date(currentDate);
    startDate.setDate(currentDate.getDate() - currentDayOfWeek);
    const newDates: string[] = [];
    for (let i = 0; i < 1; i++) {
      const date = new Date(startDate);
      date.setDate(startDate.getDate() + i);
      const formattedDate = `${date.getDate()} ${new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric' }).format(date)}`;
      newDates.push(formattedDate);
    }
    return newDates;
  }


  getDayOfWeek(date: string): string {
    const dayIndex = (new Date(date).getDay());
    return this.daysOfWeek[dayIndex];
  }
  calculateHoursbyDay(date: any, hours: any) {
    const dayIndex = (this.convertToDate(date).getDay()) % 1;
    this.totalCalulatedhours[dayIndex + 1] += hours;
  }
  convertToDate(dateString: string): Date {
    const dateParts = dateString.split('-');
    const day = parseInt(dateParts[0], 10);
    const month = parseInt(dateParts[1], 10) - 1; // JavaScript months are zero-based
    const year = parseInt(dateParts[2], 10);
    return new Date(year, month, day);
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
      this.service.getprojectbyEmployeeid(this.employeeIdToFilter).subscribe((result: any) => {
        this.getProject = result;
      });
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

  submitTimesheet() {
    const outPutData = {
      "TimeSheetId": this.ewTimeSheetId,
      "TotalAmount": 0,
      "HoursWorked": 11,
      "HourlyRate": 0,
      "ApprovedByManager": false,
      "ApprovedByClient": false,
      "Rejected": false,
      "Remarks": "Submitted",
      "FromDate": this.rangeStartDate,
      "ToDate": this.rangeEndDate,
      "SubmmittedDate": new Date(),
      "StatusHistory": "Submitted :" + new Date()
    }
    this.service
      .submittimesheet(outPutData)
      .subscribe((data) => {
        this.updatedFilterdEntries = this.filteredData.map((entry: any) => ({
          ...entry,
          TimeSheetId: data
        }));
        this.makeAPICallsForArray(this.updatedFilterdEntries)
        this.toastr.success('Success!', 'Timsheet Submitted Successfully!');
        setTimeout(() => {
          location.reload();
        }, 2000);
      }, (error => {
        this.toastr.error('Error!', error.error.Message);
      }));

  }
  convertHoursMinute(h: any) {
    if (h == undefined) {
      return { hours: 0, minutes: 0 };
    }
    const totalMinutes = Math.round(h * 60); // Convert hours to total minutes
    const hours = Math.floor(totalMinutes / 60); // Extract hours from total minutes
    const minutes = totalMinutes % 60; // Extract remaining minutes
    return { hours, minutes };
  }
  getProjectColors(ProjectId: any) {
    const project = this.getProject.find((p: any) => p.ProjectId == ProjectId);
    const ForeGroundColor = project?.ForeGroundColor || "#fff"
    const BackGroundColor = project?.BackGroundColor || "#000"
    return { ForeGroundColor, BackGroundColor };
  }

  convertData(existingData: any) {
    this.totalTimesheetHours = 0
    const filteredArray = existingData.filter((item: any) => {
      const startDate = new Date(item.StartTime);
      return startDate >= this.rangeStartDate && startDate <= this.rangeEndDate;
    });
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
      const hours = entry.HoursWorked;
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
        hours,

      };
    });
  }


  deleteTask(event: any, date: any, timesheetData: any, template: any) {
    event.stopPropagation();
    this.modalRef?.hide();
    this.modalRef = this.modalService.show(template, { class: 'modal-sm' });
    this.idToBeDeleted = timesheetData.id;
  }

  confirm(): void {
    this.message = 'Confirmed!';
    this.modalRef?.hide();
    this.delete();
    setTimeout(() => {
      location.reload();

    }, 500);
  }

  delete(): void {
    this.service.deleteTimesheet(this.idToBeDeleted).subscribe(data => {
      this.toastr.success('Success!', 'Record Deleted Successfully!');
    });

  }

  decline(): void {
    this.message = 'Declined!';
    this.modalRef?.hide();
    location.reload();
  }
}