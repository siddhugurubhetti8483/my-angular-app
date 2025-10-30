import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { first } from 'rxjs/operators';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { BsModalService, BsModalRef } from 'ngx-bootstrap/modal';
import { TimesheetService } from 'src/app/shared/services/time-sheet/time-sheet.service';
import { DatePipe } from '@angular/common';
import { ProjectService } from 'src/app/shared/services/project/project.service';

interface TimesheetEntry {
  employementStatus: boolean;
  sprint_number: string;
  description: string;
  HoursWorked: number;
  date: string;
  TaskName: string;
  ProjectName: string;
}
@Component({
  selector: 'app-create-time-sheet',
  templateUrl: './create-time-sheet.component.html',
  styleUrls: ['./create-time-sheet.component.css'],
  providers: [DatePipe]
})
export class CreateTimeSheetComponent implements OnInit {
  timesheetsForm!: FormGroup;
  timesheetsData: any;
  alert: boolean = false;
  submitted: boolean = false;
  id: number = 0;
  isAddMode!: boolean;
  message: any;
  tasks: any;
  getProject: any
  checkboxValue: boolean = false;
  filteredTasks: any;
  totalHours = 0;
  dayName: any;
  employeeId: any = localStorage.getItem('EmployeeId');
  convertedTime: any;
  convertededTime: any;
  TimeSheetId = 0;
  enteryID: any;
  isInputDisabled: boolean = false;
  getTimesheetData: any;
  latestPorject: any
  selectedOption: any;
  mindate: any;
  flag = false;
  timeInvalidError: boolean = false;
  maxDate: any; onChnageSelectedValue: any;
  constructor(
    private service: TimesheetService,
    private route: ActivatedRoute, private projectService: ProjectService,
    private formBuilder: FormBuilder, private datePipe: DatePipe,
    public BsModalService: BsModalService,
    private toastr: ToastrService, public modalRef: BsModalRef,
    private router: Router
  ) { }
  @Output() createTask = new EventEmitter<TimesheetEntry>();
  @Input() data: any;
  @Input() datafromParent: any;

  outputJson: any;
  ngOnInit(): void {
    this.getTasks();
    this.getProjects();
debugger
    if (this.data) {
      setTimeout(() => {


        this.projectService.getProjectById(this.data.projectName).subscribe((res: any) => {
          this.mindate = new Date(res?.StartDate).toISOString().split('T')[0];
          this.maxDate = new Date(res?.EndDate).toISOString().split('T')[0];
          this.filterTasksByProjectId(this.data.projectName);
        })
      }, 0);

      this.id = this.data.id;
    }
    this.isAddMode = !this.id;
    this.timesheetsForm = this.formBuilder.group({
      ProjectName: ['', [Validators.required]],
      TaskId: ['', [Validators.required]],
      WeekNo: [''],
      Description: ['', [Validators.required]],
      HoursWorked: ['', [Validators.required]],
      StartTime: ['', [Validators.required]],
      IsBillable: [true, Validators.required],
      // HEndTime: [, Validators.required],
      // HStartTime: [, Validators.required],
    }, { validators: this.checkTimeRange });

    const selectedDate = localStorage.getItem("selectedDate");
    if (selectedDate) {
      const dateParts = selectedDate.split('-');
      const day = parseInt(dateParts[0], 10);
      const month = parseInt(dateParts[1], 10) - 1; // Month is zero-based in JavaScript Date object
      const year = parseInt(dateParts[2], 10);
      const currentDate = new Date(year, month, day);
      const nextDate = new Date(currentDate);
      nextDate.setDate(currentDate.getDate() + 1);
      debugger
      const formattedDateString = nextDate.toISOString().substring(0, 10);
      this.timesheetsForm.get("StartTime")?.setValue(formattedDateString);
    }

    if (!this.isAddMode) {
      this.service.getTimesheetById(this.id)
        .pipe(first())
        .subscribe((response: any) => {
          this.getFilterData(response, response.StartTime)
          const date = new Date(response.StartTime);
          // const convertedDate = this.datePipe.transform(date, 'yyyy-MM-dd');
          const convertedDate = new Date();
          const date1 = new Date(response.StartTime);
          const date2 = new Date(response.EndTime);
          //const extractedsTime = this.datePipe.transform(date1, 'HH:mm');
          //const extractedEndtime = this.datePipe.transform(date2, 'HH:mm');
          const hoursDecimal = response.HoursWorked;
          const hours = Math.floor(hoursDecimal);
          const numberString = hours.toString();
          const numDigits = numberString.length;
          if (numDigits <= 1) {
            const hoursss = Math.floor(hoursDecimal)
            const minutesDecimal = (hoursDecimal - hours) * 60;
            const minutes = Math.round(minutesDecimal);
            this.convertededTime = `${'0' + hoursss}:${minutes.toString().padStart(2, '0')}`;
          }
          else {
            const minutesDecimal = (hoursDecimal - hours) * 60;
            const minutes = Math.round(minutesDecimal);
            this.convertededTime = `${hours}:${minutes.toString().padStart(2, '0')}`;
          }
          this.timesheetsForm.patchValue({
            ProjectName: response.ProjectId,
            TaskId: response.TaskId,
            WeekNo: response.WeekNo,
            Description: response.Description,
            HoursWorked: response.HoursWorked,
            StartTime: convertedDate,
            IsBillable: response.IsBillable,
            // HStartTime: extractedsTime,
            // HEndTime: extractedEndtime,
          });
          this.getTasks()
          setTimeout(() => {
            this.filterTasksByProjectId(response.ProjectId)
          }, 200);

        });
    }
  }
  checkTimeRange(group: any) {
  }
  getLastSequense() {
    this.projectService.getLastSequense().subscribe((res: any) => {
    })
  }

  calculateTimeLog(startTime: string, endTime: string): string {
    const timeFormatRegex = /^([01]\d|2[0-3]):([0-5]\d)$/;
    if (startTime && endTime && timeFormatRegex.test(startTime) && timeFormatRegex.test(endTime)) {
      const start = new Date(this.timesheetsForm.value?.StartTime + `T${startTime}`);
      const end = new Date(this.timesheetsForm.value?.StartTime + `T${endTime}`);

      if (!isNaN(start.getTime()) && !isNaN(end.getTime())) {
        const timeDiff = Math.abs(end.getTime() - start.getTime());
        const decimalValue = timeDiff / (1000 * 60 * 60);
        const decimalValueFormatted = decimalValue.toFixed(2);
        return decimalValueFormatted;
      } else {
        return 'Invalid time format';
      }
    } else {
      return 'Invalid input times';
    }
  }


  getProjects() {
    this.service.getprojectbyEmployeeid(this.employeeId).subscribe((result: any) => {
      this.getProject = result;
    });

  }
  getTasks() {
    this.service.getTasks().subscribe(
      (data) => {
        this.tasks = data;
      },
      (error) => {
        this.toastr.error('Error!', error.error.Message);
      }
    );
  }
  onOptionsSelected(projectid: any) {
    console.log("projectid", projectid)
    this.projectService.getProjectById(projectid).subscribe((res: any) => {
      debugger;
      this.mindate = new Date(res?.StartDate).toISOString().split('T')[0];
      this.maxDate = new Date(res?.EndDate).toISOString().split('T')[0];

    })
    this.filterTasksByProjectId(projectid);
  }

  filterTasksByProjectId(projectid: any): void {
    this.filteredTasks = this.tasks.filter((x: any) => x.ProjectId == projectid);
  }
  get f(): { [key: string]: AbstractControl } {
    return this.timesheetsForm.controls;
  }
  // calculationHour() {
  //   const getCalculatedHours = this.calculateTimeLog(this.timesheetsForm.value?.HStartTime, this.timesheetsForm.value?.HEndTime);

  // }

  // startChange(event: any) {
  //   const startTime = this.timesheetsForm.value?.HStartTime;
  //   const endTime = this.timesheetsForm.value?.HEndTime;
  //   if (startTime && endTime) {
  //     const start = new Date(`01/01/2000 ${startTime}`);
  //     const end = new Date(`01/01/2000 ${endTime}`);
  //     console.log("start", start)
  //     console.log("end", end)
  //     if (start >= end) {
  //       this.toastr.error('Error! End Time should be greater than Start Time!');
  //       setTimeout(() => {
  //         this.timesheetsForm.get("HoursWorked")?.setValue('');
  //         this.timesheetsForm.get("HEndTime")?.setValue('');
  //       }, 0);
  //       return;
  //     }
  //   }
  //   this.calculationHours()
  // }
  // EndChange(event: any) {
  //   this.calculationHours()
  // }
  // calculationHours() {
  //   const getCalculatedHours: any = this.calculateTimeLog(
  //     this.timesheetsForm.value?.HStartTime,
  //     this.timesheetsForm.value?.HEndTime
  //   );

  //   const hours = Math.floor(getCalculatedHours); // Get the integer part as hours
  //   const minutes = Math.round((getCalculatedHours - hours) * 60); // Get the decimal part as minutes

  //   // Format the hours and minutes as 'HH:mm' string
  //   const formattedHours: any = String(hours).padStart(2, '0');
  //   const formattedMinutes: any = String(minutes).padStart(2, '0');
  //   const formattedTime = `${formattedHours}:${formattedMinutes}`;
  //   if (formattedHours > 9) {
  //     this.toastr.error('Error! Total Hours should not be greater than 10 Hours !');
  //     this.timesheetsForm.get('HoursWorked')?.setValue('');
  //   } else {
  //     setTimeout(() => {
  //       this.timesheetsForm.get('HoursWorked')?.setValue(formattedTime);
  //     }, 2);
  //   }
  // }


  // calculationHours() {
  //   const getCalculatedHours = this.calculateTimeLog(this.timesheetsForm.value?.HStartTime, this.timesheetsForm.value?.HEndTime);
  //   const gkt = getCalculatedHours.toString();
  //   const numberParts = gkt.toString().split('.'); // Split the number into integer and decimal parts
  //   const formattedInteger = numberParts[0]; // Get the integer part of the number
  //   const formattedDecimal = numberParts[1] ? ':' + numberParts[1] : ''; // Get the decimal part of the number and add a colon if it exists
  //   const formattedNumber = formattedInteger + formattedDecimal; // Combine the integer and decimal parts
  //   const date = new Date();
  //   date.setHours(parseInt(formattedNumber.split(':')[0], 10));
  //   date.setMinutes(parseInt(formattedNumber.split(':')[1], 10));
  //   this.convertedTime = this.datePipe.transform(date, 'hh:mm');

  //   setTimeout(() => {
  //     this.timesheetsForm.get("HoursWorked")?.setValue(this.convertedTime);
  //   }, 2);
  // }

  checkTimeOverlap(currentStartTime: Date, currentEndTime: Date) {
    this.service.getTimesheetEntries().subscribe((result: any) => {
      for (const entry of result) {
        if (
          (currentStartTime >= entry.startTime && currentStartTime <= entry.endTime) ||
          (currentEndTime >= entry.startTime && currentEndTime <= entry.endTime) ||
          (currentStartTime <= entry.startTime && currentEndTime >= entry.endTime)
        ) {
          this.toastr.error('There is an overlap in the timesheet.');
          return true; // Overlap detected
        }
      }
      return false; // No overlap
    });
  }
  onDatechange(e: any) {
    this.onChnageSelectedValue = e

  }


  onSubmit(): void {
    const selectedD: any = localStorage.getItem("selectedDate");
    this.onOptionsSelected(this.timesheetsForm.value?.ProjectName)

    //const getCalculatedHours = this.calculateTimeLog(this.timesheetsForm.value?.HStartTime, this.timesheetsForm.value?.HEndTime);
    const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const startTimeString = this.timesheetsForm.value?.StartTime;
    const startTime = new Date(startTimeString);
    if (!isNaN(startTime.getTime())) {
      const dayNumber = startTime.getDay();
      this.dayName = dayNames[dayNumber];
    }
    const datePipe = new DatePipe('en-US');
    // const formattedDate = datePipe.transform(this.timesheetsForm.value?.StartTime, 'yyyy-MM-dd\'T\'' + this.timesheetsForm.value?.HEndTime);
    // const startdateDate = datePipe.transform(this.timesheetsForm.value?.StartTime, 'yyyy-MM-dd\'T\'' + this.timesheetsForm.value?.HStartTime);
    const projectid = this.timesheetsForm.value?.ProjectName;
    const TimeSheetEntryId = this.id;
    const hoursArray = this.timesheetsForm.value?.HoursWorked?.split(":");
    const getFilValue = hoursArray[1] / 60;
    const hours = parseFloat(hoursArray[0]) + getFilValue;
    // const startE = new Date(startdateDate?.toString() || "");
    // const EndE = new Date(formattedDate?.toString() || "");

    // this.checkTimeOverlap(startE, EndE)

    this.outputJson = {
      "TimeSheetEntryId": TimeSheetEntryId,
      "TimeSheetId": 0,
      "TaskId": this.timesheetsForm.value.TaskId,
      "EmployeeId": this.employeeId,
      "ProjectId": projectid,
      "Description": this.timesheetsForm.value?.Description,
      "HoursWorked": hours,
      "WorkingDate": this.timesheetsForm.value?.StartTime,
      // "EndTime": formattedDate,
      "WeekNo": parseInt(this.timesheetsForm.value?.WeekNo),
      "IsBillable": this.timesheetsForm.value?.IsBillable,
      "Day": this.dayName
    }
    this.getFilterData(this.outputJson, this.timesheetsForm.value?.StartTime)


    this.submitted = true;
    if (this.timesheetsForm.invalid) {
      return;
    }
    if (this.isAddMode) {
      this.createTimesheet();
    } else {
      this.updateTimesheet(this.outputJson);
    }
  }

  getProjectName(projectId: string): string | undefined {
    const project = this.getProject.find((p: any) => p.ProjectId == projectId);
    return project ? project.ProjectName : undefined;
  }
  getTaskName(TaskId: string): string | undefined {
    const project = this.tasks?.find((p: any) => p.TaskId == TaskId);
    return project ? project.Name : undefined;
  }
  createTimesheet() {
    this.service
      .addTimesheet(this.outputJson)
      .subscribe((data) => {
        this.timesheetsData = data;
        if(this.timesheetsData.Success == true)
        {
            this.toastr.success('Success!', 'Record Added Successfully!');
            setTimeout(() => {
              location.reload();
            }, 2000);
        }else if(this.timesheetsData.Success == false){
          this.toastr.error('Error!', 'Worked hours more than 24 hours');
        }
        this.onSuccess();
        this.modalRef?.hide();


      }, (error => {
        this.toastr.error('Error!', error.error.Message);
      }));
    window.scroll(0, 0);
  }

  updateTimesheet(outputJson: any) {

    const projectName = this.getProjectName(this.outputJson.projectid);
    const TaskName = this.getTaskName(this.timesheetsForm.value.TaskId);
    this.service
      .updateTimesheetUrl(this.id, outputJson)
      .subscribe((data) => {
        this.timesheetsData = data;
        this.toastr.success('Success!', 'Record Updated Successfully!');
        setTimeout(() => {
          location.reload();
        }, 2000);
        this.onSuccess();
      }, (error => {
        this.toastr.error('Error!', error.error.Message);
      }));
    window.scroll(0, 0);
  }

  public onSuccess() {
    setTimeout(() => {
      this.router.navigate(['/app-view-time-sheet']);
    }, 3000)
  }
  onDelete() {
  }
  closeCreateTaskModal() {
    this.modalRef?.hide();
    location.reload();
  }
  getFilterData(response: any, date: any) {
    const getFilteredData = new Promise((resolve, reject) => {
      this.service.getTimesheetEntries().subscribe((result: any) => {
        setTimeout(() => {
          const filteredData = result.filter((entry: { EmployeeId: any; }) => entry.EmployeeId === this.employeeId);
          if (filteredData) {
            const jsonData = this.convertData(filteredData);
            this.getReponsedata(jsonData, date)
            this.getTimesheetData = jsonData;
            resolve(jsonData);
          }
        }, 100);

      }, (error: any) => {
        reject(error);
      });
    });

  }

  getReponsedata(jsonData: any, date: any) {
    const inputDate = new Date(date);
    const day = String(inputDate.getDate()).padStart(2, "0"); // Get day and pad with leading zero if necessary
    const month = String(inputDate.getMonth() + 1).padStart(2, "0"); // Get month (months are zero-based) and pad with leading zero if necessary
    const year = inputDate.getFullYear(); // Get year
    const convertedDate = `${day}-${month}-${year}`;
    const filteredData = jsonData.filter((entry: any) => entry.date === convertedDate);

    for (const item of filteredData) {
      const hourValue = Number(item.hours.replace('h', ''));
      this.totalHours += hourValue;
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
