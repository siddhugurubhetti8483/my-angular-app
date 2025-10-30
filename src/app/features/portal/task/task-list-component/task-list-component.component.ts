import { Component, EventEmitter, OnInit, Output, TemplateRef } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { APP_CONSTANTS } from 'src/app/shared/constants';
import { TaskService } from 'src/app/shared/services/task/task.service';
import { AddEditTaskComponentComponent } from '../add-edit-task-component/add-edit-task-component.component';
import { BsModalService } from 'ngx-bootstrap/modal';

@Component({
  selector: 'app-task-list-component',
  templateUrl: './task-list-component.component.html',
  styleUrls: ['./task-list-component.component.css']
})
export class TaskListComponentComponent implements OnInit {
  taskListForm!: FormGroup;
  timesheetsData: any;

  page: number = 1;
  count: number = 0;
  tableSize: number = 10;
  tableSizes: any = [10, 20, 50, 100];
  hoveredIndex: any;
  showMenu: boolean = false;
  btnshw: boolean = false;
  countb: number = 0;
  allcheck: boolean = false;
  delid: number[] = [];
  totalTimeSheet = 0;
  filteredData: any;
  projectId1: any = 0;
  submitted: any;
  projectLists: any = [];
  projectTaskList: any[] = [];
  userSelectedTaskId: any = ""
  public selectedElements: any = [];
  editTypeId: any;
  modalRef: any;
  parentData: any;
  searchValue:any=[];
  searchTextBox:boolean=false;
  recentSearch:any=[];
  recentSearchData:any=[];
  recentSearchIndex:any=0;
  public searchText: any;
  @Output() dataChange = new EventEmitter<string>();
  constructor(private service: TaskService,
    private route: ActivatedRoute,
    private formBuilder: FormBuilder, public taskService: TaskService,
    private toastr: ToastrService,
    public childComponent: AddEditTaskComponentComponent,
    private router: Router,
    private modalService: BsModalService,) { }
  ngOnInit(): void {

    this.intilizationTaskListFrom();
    this.getTaskDetails(0);

    this.fetchGetData();
    if (history.state.data) {
      this.projectId1 = history.state.data.projectId;
      this.getProjectTask(parseInt(this.projectId1));
    }
  }

  public intilizationTaskListFrom(): void {
    this.taskListForm = this.formBuilder.group({
      TaskId: [APP_CONSTANTS.defaultNumber],
      Name: [APP_CONSTANTS.emptyString],
      Description: [APP_CONSTANTS.emptyString],
      ProjectId: [APP_CONSTANTS.defaultNumber],
    })
  }

  public fetchGetData(): void {
    let resp = this.service.getTaskDetails().subscribe({
      next: (res: any) => {
        if (res.statusCode == 200) {
          this.projectLists = res.data;
        }
      },
      error: (err: any) => { },
    });
  }
  itemcount(): any {
    if (this.page > 1) {
      let f = this.page * 10 - 9;
      let l = this.page * 10;
      return f + '-' + l;
    } else {
      return '01-10';
    }
  }

  sortColumn: string = '';
  sortDirection: number = 1;
  sortData(columnName: string): void {
   if (this.sortColumn === columnName) {
   this.sortDirection = -this.sortDirection;
   } else {
   this.sortColumn = columnName;
   this.sortDirection = 1;
   }
 
   // Perform the sorting
   this.filteredData.sort((a: any, b: any) => {
   const valueA = a[this.sortColumn].toLowerCase();
   const valueB = b[this.sortColumn].toLowerCase();
 
   if (valueA < valueB) {
   return -1 * this.sortDirection;
   } else if (valueA > valueB) {
   return 1 * this.sortDirection;
   } else {
   return 0;
   }
   });
   }

  suggestion(FilterValue: string){
    this.searchValue=[];
    if(FilterValue.length>1){
      this.searchTextBox=true;
      let searchData=FilterValue.toLowerCase();
      this.searchValue=this.filteredData.filter((ele:any) => {
        return ele.projectName.toLowerCase().match(searchData);
      });
      this.searchTextBox=true;
      let rSearchData=FilterValue.toLowerCase();
      this.recentSearchData=this.recentSearch.filter((ele:any) => {
        return ele.projectName.toLowerCase().match(rSearchData);
      });
    }
  }
  selectSearch(value:any){
  this.searchText=value.projectName;
  this.searchTextBox=false;
  this.recentSearch[this.recentSearchIndex]=value;
  this.recentSearchIndex=this.recentSearchIndex+1;
  }

  onTableSizeChange(event: any): void {
    this.tableSize = event.value;
    console.log("this.tableSize", this.tableSize)
    this.page = 1;
    this.getTaskDetails(0)
  }
  onClose() {
    location.reload();
    this.modalRef?.hide();
  }
  findProjectName(projectId: any) {
    const project = this.projectLists.find((item: any) => item.ProjectId === projectId);
    return project ? project.ProjectName : "Project Not Found";
  }

  getTaskDetails(getProjectId: any) {
    let resp = this.taskService.getAllTask();
    resp.subscribe((report: any) => {
      this.projectTaskList = report;
      const projectTasksMap = new Map<number, any[]>();
      this.projectTaskList.forEach((task: any) => {
        const projectId = task.ProjectId;
        if (projectTasksMap.has(projectId)) {
          projectTasksMap.get(projectId)!.push(task);
        } else {
          projectTasksMap.set(projectId, [task]);
        }
      });
      this.projectTaskList.sort((a:any, b:any) => b.TaskId - a.TaskId);
      if (getProjectId === 0) {
        this.filteredData = this.projectTaskList;
      } else {
        this.filteredData = projectTasksMap.get(getProjectId) || [];
      }
      this.filteredData = this.filteredData.filter((task: any) => {
        return this.projectLists.some((project: any) => project.ProjectId === task.ProjectId);
      });
      this.filteredData = this.filteredData.map((item: any) => {
        const projectName = this.findProjectName(item.ProjectId);
        return { ...item, projectName: projectName };
      });
      this.totalTimeSheet = this.filteredData.length;
    });
  }

  onTableDataChange(event: any) {
    this.page = event;
    this.getTaskDetails(this.projectId1);
  }

  ProjectListDropdownChange(event: any) {
    const getProjectId = parseInt(event.target.value);
    this.projectId1 = getProjectId;
    this.getTaskDetails(getProjectId);
  }
  public getProjectTask(projectId: number): void {
    this.projectId1 = projectId
    this.service.getProjectTaskId(projectId).subscribe({
      next: (res: any) => {
        this.projectTaskList = res;
      },
      error: (err: any) => { },
    });
  }
  addTask(id: any, template: any) {
    console.log("id", id)
    localStorage.removeItem("test")
    if (id) {
      this.parentData = id;
      this.dataChange.emit(this.parentData);
      this.childComponent.receiveData(this.parentData);
    }
    else {
      this.dataChange.emit('');
    }
    this.modalRef = this.modalService.show(AddEditTaskComponentComponent);
  }
  public onDeleteTasks() {
    let idArray = [];
    if (this.selectedElements) {
      idArray = this.selectedElements.map((object: any) => {
        return object.TaskId;
      });
    }
    if (this.selectedElements && this.selectedElements.length === 1) {
      let reps = this.service.onDeleteTaskById(this.userSelectedTaskId);
      reps.subscribe((report: any) => {
        if (report.statusCode == 200) {
          this.toastr.success('Success!', 'Record Added Successfully!');
          this.selectedElements.length = 0;
          this.fetchGetData()
          this.reloadComponent();
          this.getTaskDetails(0)
        }
        else {
          this.toastr.error('error', 'Error in Add!');
        }
      });
    } else {
      let reps = this.service.onDeleteTaskById(idArray);
      reps.subscribe((report: any) => {
        console.log(report);
        if (report.statusCode == 200) {
          this.toastr.success('Success!', 'Record Added Successfully!');
          this.selectedElements.length = 0;
        }
        else {
          this.toastr.error('error', 'Error in Add!');
        }
      });
    }
    this.reloadComponent();
  }

  reloadComponent() {
    this.router.routeReuseStrategy.shouldReuseRoute = () => false;
    this.router.onSameUrlNavigation = 'reload';
    this.router.navigate(['/app-task-list-component']);
  }
}
