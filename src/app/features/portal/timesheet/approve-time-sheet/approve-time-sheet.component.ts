import { Component, OnInit, TemplateRef } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { TimesheetService } from 'src/app/shared/services/time-sheet/time-sheet.service';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { TaskService } from 'src/app/shared/services/task/task.service';
@Component({
  selector: 'app-approve-time-sheet',
  templateUrl: './approve-time-sheet.component.html',
  styleUrls: ['./approve-time-sheet.component.css']
})
export class ApproveTimeSheetComponent implements OnInit {
  timesheetsData: any;
  clientData: any;
  approveMangerData: any;
  modalRef: BsModalRef | undefined;
  submitTimeSheetData: any;
  approvedClientData: any;
  approvedData: any;
  rejectData: any;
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
  dropDownId: any;
  selectedRow: any;
  totalRecords = 0;
  isConditionMet: boolean = true;
  currentDay: Date | null = null;
  parentData: any;
  public selectedElements: any = [];
  constructor(private service: TimesheetService,
    private route: ActivatedRoute, public taskService: TaskService,
    private formBuilder: FormBuilder, private modalService: BsModalService,
    private toastr: ToastrService,
    private router: Router) { }

  ngOnInit() {
    this.dropDownId = '0';
    this.service.getSubmittedTimesheets().subscribe((timesheetsData: any) => {
      this.timesheetsData = timesheetsData
    });
  }
  onSubmitApprovedMang() {
    this.service.addApprovedTimeSheetManager(this.selectedElements).subscribe((data: any) => {
      this.approveMangerData = data;
      this.toastr.success('Success!', 'Time sheet Approved Successfully!');
      location.reload()
    }, ((error: any) => {
      this.toastr.error('error', 'Error in Approving Time sheet!');
    }));
  }

  onSubmitApprovedClient() {
    this.service.addApprovedTimeSheetClient(this.selectedElements).subscribe((data: any) => {
      this.approvedClientData = data;
      this.toastr.success('Success!', 'Time sheet Approved Successfully!');
      location.reload()
    }, ((error: any) => {
      this.toastr.error('error', 'Error in Approving Time sheet!');
    }));
  }

  onGenerteInvoice() {
    this.service.onGenerteInvoice(this.selectedElements).subscribe((data: any) => {
      this.submitTimeSheetData = data;
      this.toastr.success('Success!', 'Invoice Generated Successfully!');
      location.reload()
    }, ((error: any) => {
      this.toastr.error('error', 'Error in Generating Invoice!');
    }));
  }

  getStatusClass(item: any): string {
    if (item.Rejected == false && item.ApprovedByClient == false && item.ApprovedByManager == false) {
      return 'submitted';
    } else if (item.Rejected == true) {
      return 'rejected';
    } else if (item.ApprovedByClient == true) {
      return 'boxapprovedbyClient';
    } else if (item.ApprovedByManager == true && item.ApprovedByClient == false) {
      return 'approvedbyManger';
    } else {
      return '';
    }
  }

  rejectTimeSheet() {
    this.service.addReject(this.selectedElements).subscribe((data: any) => {
      this.approveMangerData = data;
      this.toastr.success('Success!', 'Record Rejected Successfully!');
      location.reload()
    }, ((error: any) => {
      this.toastr.error('error', 'Error in Rejection!');
    }));
  }
  onTableDataChange(event: any) {
    this.page = event;
    this.ngOnInit();
  }
  public TimeSheetStatusDropDown(event: any) {
    this.dropDownId = event.target.value;
    if (event.target.value === "1") {
      this.service.getRejectedTimesheets().subscribe((rejectData: any) => {
        this.timesheetsData = rejectData;
        this.totalRecords = rejectData.length;
      });
    }
    else if (event.target.value === "2") {
      this.service.getApproveByManagerTimesheets().subscribe((approvedData: any) => {
        this.timesheetsData = approvedData;
        this.totalRecords = approvedData.length;
      });
    } else if (event.target.value === "3") {
      this.service.getApprovebyClientTimesheets().subscribe((clientData: any) => {
        this.timesheetsData = clientData;
        this.totalRecords = clientData.length;
      });
    }
    else {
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

  checkAndAddElement(element: any): void {
    this.selectedElements.push(element);
    this.selectedRow = this.selectedElements.length;
  }

  checkAndRemoveElement(element: any): void {
    const filteredArray = this.selectedElements.filter((object: any) => {
      return object.TimesheetId !== element.TimesheetId;
    });
    this.selectedElements = filteredArray;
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

  public allocateProject(e: number) {
    this.router.navigate(['/app-employee-allocation-for-project'],
      { state: { data: { projectId: e } } });
  }

  public isNullOrEmpty = (str: string | any[]) => {
    return !str || 0 === str.length;
  };
  isAllCheckBoxChecked() {
    return this.timesheetsData.length > 0 && this.selectedElements.length === this.timesheetsData.length;
  }

  checkAllCheckBox(event: any) {
    if (event.target.checked) {
      this.timesheetsData.forEach((element: any) => {
        if (!this.selectedElements.some((el: any) => el.TimesheetId === element.TimesheetId)) {
          this.checkAndAddElement(element);
          this.countb++;
        }
      });
    } else {
      this.timesheetsData.forEach((element: any) => {
        this.checkAndRemoveElement(element);
        this.countb--;
      });
    }
  }

  isElementSelected(element: any) {
    return this.selectedElements.some((el: any) => el.TimesheetId === element.TimesheetId);
  }
  editProject(project: any, template: TemplateRef<any>) {
    const getDetails = project

    this.taskService.getProject().subscribe((result: any) => {
      let matchingProjectId: number | null = null;
      for (const project of result) {
        if (project.ProjectName === project.ProjectName) {
          matchingProjectId = project.ProjectId;
          console.log("matchingProjectId", matchingProjectId)
          getDetails['projectName'] = matchingProjectId;
          getDetails['id'] = 186;

          // this.service.getTimesheetEntries().subscribe((result: any) => {
          //   const foundEntries = result.filter((entry:any) => {
          //     console.log("retrun",entry)
          //     console.log("project",project)
          //     return (
          //       entry.StartTime === project.FromDate &&
          //       entry.EndTime === project.ToDate &&
          //       entry.ProjectId === matchingProjectId
          //     );
          //   });

          //   if (foundEntries.length > 0) {
          //     console.log("Found matching entries:", foundEntries);
          //     // Here you can access the TimeSheetEntryId from foundEntries[0].TimeSheetEntryId
          //   } else {
          //     console.log("No matching entries found.");
          //   }
          // })


          break
        }
      }
    })
    localStorage.removeItem("selectedDate")
    localStorage.setItem("upateDate", project.date)

    this.parentData = getDetails;
    setTimeout(() => {
      this.modalRef = this.modalService.show(template);
    }, 2000);
  }

  onClose() {
    localStorage.removeItem("selectedDate")
    location.reload(); this.modalRef?.hide();
  }
  addTask(task: any) {
  }
}

