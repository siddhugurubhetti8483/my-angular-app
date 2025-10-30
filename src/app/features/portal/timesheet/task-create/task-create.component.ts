import { Component, EventEmitter, OnInit, Output } from '@angular/core';
interface TimesheetEntry {
  // day: string;
  // time: string;
  // duration: string;
  // isBillable: boolean;
  employementStatus: boolean;
  sprint_number:string;
  description:string;
  hours:string;
  date:string;
  taskName: string;
  projectName: string;
}
@Component({
  selector: 'app-task-create',
  templateUrl: './task-create.component.html',
  styleUrls: ['./task-create.component.css']
})
export class TaskCreateComponent  {
 
  projects = ["Project 1","Project 2","Project 3","Project 4",]
  @Output() createTask = new EventEmitter<TimesheetEntry>();
  taskName: string = '';
  projectName: string = '';
  duration: string =" 0";
  isBillable: boolean = false;
  employementStatus: boolean = false;
  sprint_number: string = '';
  description: string = '';
  hours: string = '';
  date: string = '';
  submitForm() {
    const newTask: TimesheetEntry = {
      taskName: this.taskName,
      projectName: this.projectName,
      date:this.date,
      employementStatus:this.employementStatus,
      hours:this.hours,
      description:this.description,
      sprint_number:this.sprint_number,
      // duration: this.duration, 
      // isBillable: this.isBillable,
   
      // day: '', // Set to null for now, it will be assigned in the TimesheetComponent
      // time: '', // Set to null for now, it will be assigned in the TimesheetComponent
    };
    console.log("newTask",newTask)
    this.createTask.emit(newTask);
    this.resetForm();
  }
  resetForm() {
    this.taskName = '';
    this.projectName = '';
    this.duration = "0";
    this.isBillable = false;
  }
}