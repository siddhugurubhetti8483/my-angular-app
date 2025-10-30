import { Component, Input, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
import { APP_CONSTANTS } from 'src/app/shared/constants';
import { AccountService } from 'src/app/shared/services/account/account.service';
import { PracticesService } from 'src/app/shared/services/practices/practices.service';
import { ProjectCostingTypesService } from 'src/app/shared/services/project-costing-types/project-costing-types.service';
import { TaskService } from 'src/app/shared/services/task/task.service';
import { TimesheetService } from 'src/app/shared/services/time-sheet/time-sheet.service';

@Component({
  selector: 'app-add-edit-task-component',
  templateUrl: './add-edit-task-component.component.html',
  styleUrls: ['./add-edit-task-component.component.css'],
})
export class AddEditTaskComponentComponent implements OnInit {
  // public fileName = 'projectCostingData.xlsx';
  addTaskForm!: FormGroup;
  // public practiceDetails: any = [];
  public submitted: boolean = false;
  // public rowData: any;
  // public searchText: any;
  // public page: number = 1;
  // public count: number = 0;
  // public totalProjectCostingTypeRecords = 0;
  // public tableSize: number = 10;
  // public tableSizes: any = [10, 20, 50, 100];
  // public hoveredIndex: any;
  // public showMenu: boolean = false;
  // public btnshw: boolean = false;
  // public countb: number = 0;
  // public allcheck: boolean = false;
  // public conDeletestatus: boolean = false;
  // public filteredData: any;
  // // public mode = APP_CONSTANTS.create;
  receivedData: any;
  getProject: any
  public addmode: boolean = true;
  // public key: string = 'rowData.name';
  // public reverse: boolean = false;
  // public key1: string = 'rowData.isDeleted';
  public taskData: any;
  public defaultProject:any = 0;
  // public message: any;
  // public EditTaskId: number = 0;
  // public selectedElements: any = [];
  // recentSearchIndex: any = 0;
  // recentSearch: any = [];
  // recentSearchData: any = [];
  // searchTable: any = [];
  // searchTextBox: boolean = false;
  // searchValue: any = [];
  projectTaskList: any;
  filteredTasks: any;
  tasks: any = [];
  // projectId1: any = '';
  mode: any = '';
  // @Input() currentSelectedTab: any;
  modalRef: BsModalRef | undefined;
  // dialogRef: any;
  taskDetail: any;
  @Input() dataFromParent: any;
  // taskDescription: any = "";
  // TaskName: any = "";
  taskId: any = ""
  getProjectId: any;
  listTask: any;
  TaskNameModel: any;
  AddMode = true;
  editMode = false;
  constructor(
    private modalService: BsModalService,
    public formBuilder: FormBuilder,
    private practiceService: PracticesService,
    public taskService: TaskService,
    private toastr: ToastrService, private service: TimesheetService,
    private router: Router
  ) {
    this.initializeSkillSetForm()
    // this.mode = history.state.data.mode;
    this.taskDetail = history.state.data;
  }

  receiveData(data: any) {
    this.receivedData = data;
    console.log("dataFromParent", this.dataFromParent)
    if (this.receivedData) {
      this.dataFromParent = {
        template: "edit"
      }
      this.AddMode == false;
      this.editMode == true;
    }
    localStorage.removeItem("test")
    localStorage.setItem("test", JSON.stringify(data))



  }
  ngOnInit(): void {

    this.fetchGetData();
    this.getProjects();


  }
  ngAfterViewInit() {
    const taskDataString: any = localStorage.getItem('test');
    const taskData = JSON.parse(taskDataString);
    if (taskData) {
      this.taskId = taskData.TaskId;
      console.log("this.taskId", this.taskId)

      this.AddMode = false;
      this.editMode = true;
      if (this.addTaskForm) {

        this.addTaskForm.patchValue({
          Name: taskData.Name,
          ProjectId: taskData.ProjectId,
          Description: taskData.Description,
          ProjectName: [''],
        });

        console.log("this.addTaskForm", this.addTaskForm)

      }
    } else {
      localStorage.removeItem("test")
      this.AddMode = true;
      this.editMode = false;
    }

  }

  onClose() {
    location.reload();
    this.modalRef?.hide();
    //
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
    console.log("filterTasksByProjectId", projectid)
    this.filterTasksByProjectId(projectid);
  }
  filterTasksByProjectId(projectid: any): void {
    this.filteredTasks = this.tasks.filter((x: any) => x.ProjectId == projectid);
  }
  public initializeSkillSetForm(): void {
    let unamePattern =  /^[a-zA-Z][a-zA-Z ]*$/;
    this.addTaskForm = this.formBuilder.group({
      ProjectName: ['', [Validators.required]],
      Name: ['', [Validators.required,Validators.pattern(unamePattern)]],
      Description: ['', [Validators.required]],
      ProjectId: ['', [Validators.required]],
    });
  }





  public onsubmitForm(): void {
    console.log("test")
    this.submitted = true;
    console.log("invalid ",this.addTaskForm.invalid)
    // if (this.addTaskForm.invalid) {
    //   return;
    // }
    // this.addTaskForm.value.ProjectId = this.listTask.data.
    this.taskService
      .addCreateTask(this.addTaskForm.value)
      .subscribe((data: any) => {
        this.taskData = data;
        if (this.taskData.Success) {
          this.toastr.success('Success!', 'Record Added Successfully!');
          setTimeout(() => {
            location.reload();
          }, 10);
        } else {
          this.toastr.error('error', 'Error in Add!');
        }
      });

    this.reloadComponent();
  }
  // public onEditRecord(recordToEdit: any): void {
  //   let response = this.taskService.getProjectTaskId(recordToEdit);
  //   response.subscribe((res: any) => {
  //     this.EditTaskId = recordToEdit;
  //     this.addTaskForm.patchValue(res.data);
  //   });
  //   this.mode = APP_CONSTANTS.edit;
  //   window.scrollTo(0, 0);
  // }

  public onUpdateTaskForm(): void {
    console.log("edit")
    this.taskService
      .editTask(this.taskId, this.addTaskForm.value)
      .subscribe((data: any) => {
        this.taskData = data;
        // this.resetForm();
        if (this.taskData.Success) {
          this.toastr.success('Success!', 'Record Updated Successfully!');
          setTimeout(() => {
            location.reload();
          }, 10);
        } else {
          this.toastr.error('error', 'Error in Update!');
        }
      });

    this.reloadComponent();
  }

  public getAll() {
    let resp = this.taskService.getAllTask();
    resp.subscribe((report: any) => {
      this.projectTaskList = report;
    });
  }

  fetchGetData() {
    let resp = this.taskService.getTaskDetails().subscribe({
      next: (res: any) => {
        if (res.statusCode == 200) {

          this.listTask = res.data;
          console.log("this.listTask", this.listTask)
        }
      },
      error: (err: any) => { },
    });
  }

  ProjectListDropdownChangeAddEdit(e: any) {
    // this.getAll(parseInt(event.target.value));
    let resp = this.taskService.getAllTask();
    resp.subscribe((report: any) => {
      this.projectTaskList = report;
    });

    // const getProjectId = parseInt(e.target.value)
    // console.log("getProject",getProjectId)
    // this.filteredData = this.projectTaskList.filter((entry: { ProjectId: number; }) => entry.ProjectId === getProjectId);
    // console.log("filteredTasks",this.filteredData)

  }

  public resetForm(): void {

    this.reloadComponent();
  }

  reloadComponent() {
    this.router.routeReuseStrategy.shouldReuseRoute = () => false;
    this.router.onSameUrlNavigation = 'reload';
    this.router.navigate(['/app-task-list-component']);
  }

  getProjects() {
    this.taskService
      .getProject()
      .subscribe((data) => {
        this.getProject = data;
      }, ((error: any) => {
        this.toastr.error('Error!', error.error.Message);
      }));

  }

}
