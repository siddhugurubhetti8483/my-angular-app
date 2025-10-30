import { FormBuilder } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
import { TimesheetService } from 'src/app/shared/services/time-sheet/time-sheet.service';
import { Component, OnInit, TemplateRef, AfterViewInit, HostListener } from '@angular/core';
@Component({
  selector: 'app-time-sheet-status',
  templateUrl: './time-sheet-status.component.html',
  styleUrls: ['./time-sheet-status.component.css']
})
export class TimeSheetStatusComponent implements OnInit {
  timesheetsData: any;
  clientData:any;
  approvedData:any;
  rejectData:any;
  TotalProjects = 0;
  ActiveProjects = 0;
  InActiveProjects = 0;
  rowData: any = [];
  searchText: any;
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
  selectedRow:any;
  totalRecords = 0;
  public selectedElements: any = [];
  currentDay: Date | null = null;
  modalRef: BsModalRef | undefined;
  parentData:any;
  constructor(
    private service: TimesheetService,
    private route: ActivatedRoute,
    private formBuilder: FormBuilder,private modalService: BsModalService,
    private toastr: ToastrService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.service.getSubmittedTimesheets().subscribe((timesheetsData: any) => {
      this.timesheetsData = timesheetsData
    });
  }

  onTableDataChange(event: any) {
    this.page = event;
    this.ngOnInit();
  }

  TimeSheetStatusDropDown(event:any):void{
    //console.log("Selected values", event.target.value);
    if(event.target.value === "1"){
      this.service.getRejectedTimesheets().subscribe((rejectData: any) => {
        this.timesheetsData = rejectData;
        this.totalRecords = rejectData.length;
      });
    }
    else if(event.target.value === "2"){
      this.service.getApproveByManagerTimesheets().subscribe((approvedData: any) => {
        this.timesheetsData = approvedData;
        this.totalRecords = approvedData.length;
      });
    }else if(event.target.value === "3"){
      this.service.getApprovebyClientTimesheets().subscribe((clientData: any) => {
        this.timesheetsData = clientData;
        this.totalRecords = clientData.length;
      });
    }else{
      this.service.getSubmittedTimesheets().subscribe((timesheetsData: any) => {
        this.timesheetsData = timesheetsData
        this.totalRecords = timesheetsData.length;
      });
    }
  }

  public timeSheetGet(projectId: number): void {
    this.service.getSubmittedTimesheets().subscribe({
      next: (res: any) => {
        this.timesheetsData = res;
      },
      error: (err: any) => { },
    });
  }

  sort(key: string) {
  }

  addToSelectedElements(element: any, event: any) {
    if (event.target.checked) {
      this.checkAndAddElement(element);
      this.countb++;
    } else {
      this.checkAndRemoveElement(element);
      this.countb--;
    }
  }
  getDetails(updateData: any, template: TemplateRef<any>) {
    console.log("updateData",updateData)
    localStorage.removeItem("selectedDate")
     localStorage.setItem("upateDate",updateData.date)
     this.parentData = updateData
    this.modalRef = this.modalService.show(template);
  }
  checkAndAddElement(element: any): void {
    this.selectedElements.push(element);
    //console.log("this.selectedElements",this.selectedElements)
    this.selectedRow = this.selectedElements.length;
  }

  checkAndRemoveElement(element: any): void {
    const filteredArray = this.selectedElements.filter((object: any) => {
      return object.TimesheetId !== element.TimesheetId;
    });
    this.selectedElements = filteredArray;
    //console.log("this.selectedElements",this.selectedElements)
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
 onClose() {
    localStorage.removeItem("selectedDate")
    location.reload(); this.modalRef?.hide();
  }
  addTask(task: any) {
  }
  getStatusClass(item: any): string {
    if (item.Rejected == false && item.ApprovedByClient == false && item.ApprovedByManager == false) {
      return 'submitted';
    } else if (item.Rejected == true) {
      //console.log("Rejcted")
      return 'rejected';
    } else if (item.ApprovedByClient == true) {
      return 'boxapprovedbyClient';
    } else if (item.ApprovedByManager == true && item.ApprovedByClient == false) {
      return 'approvedbyManger';
    } else {
      return '';
    }
  }

  public allocateProject(e: number) {
    this.router.navigate(['/app-employee-allocation-for-project'],
      { state: { data: { projectId: e } } });
  }
  isAllCheckBoxChecked() {
    return this.timesheetsData.length > 0 && this.selectedElements.length === this.timesheetsData.length;
  }

  checkAllCheckBox(event: any) {
    if (event.target.checked) {
      this.timesheetsData.forEach((element:any) => {
        if (!this.selectedElements.some((el:any) => el.TimesheetId === element.TimesheetId)) {
          this.checkAndAddElement(element);
          this.countb++;
        }
      });
    } else {
      this.timesheetsData.forEach((element:any) => {
        this.checkAndRemoveElement(element);
        this.countb--;
      });
    }
  }

  isElementSelected(element: any) {
    return this.selectedElements.some((el:any) => el.TimesheetId === element.TimesheetId);
  }

}
