import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { TimesheetService } from 'src/app/shared/services/time-sheet/time-sheet.service';
import * as XLXS from 'xlsx';

@Component({
  selector: 'app-list-time-sheet',
  templateUrl: './list-time-sheet.component.html',
  styleUrls: ['./list-time-sheet.component.css']
})
// export class ListTimeSheetComponent implements OnInit {

//   constructor() { }

//   ngOnInit(): void {
//   }

// }

export class ListTimeSheetComponent implements OnInit {
  fileName = 'timeSheetData.xlsx';
  timeSheetData: any;
  searchText: any;
  page: number = 1;
  count: number = 0;
  tableSize: number = 10;
  totalAccount: number = 0;
  tableSizes: any = [10, 20, 50, 100];
  hoveredIndex: any;
  showMenu: boolean = false;
  btnshw: boolean = false;
  countb: number = 0;
  allcheck: boolean = false;
  totalTimeSheet = 0;
  activeTimeSheet = 0;
  inactiveTimeSheet = 0;
  rowData: any = [];
  public selectedElements: any = [];
  constructor(private timeSheet: TimesheetService,
    private toastr: ToastrService,
    private router: Router
    ) {}

  ngOnInit(): void {
    this.fetchTimeSheet();
    // this.FetchEmployeeCount();
  }
  fetchTimeSheet(): void {
    let resport = this.timeSheet.getTimesheets();
    resport.subscribe((report: any) => {
      this.timeSheetData = report;
    });
  }
  // FetchEmployeeCount(): void {
  //   let resp = this.employee.getEmployeeCount();

  //   resp.subscribe((report: any) => {
  //     this.rowData = report;

  //     for (let i = 0; i < this.rowData.length; i++) {
  //       if (this.rowData[i].Type === 'ActiveEmployees') {
  //         this.activeEmployee = this.rowData[i].Count;
  //       } else if (this.rowData[i].Type === 'InActiveEmployees') {
  //         this.inactiveEmployee = this.rowData[i].Count;
  //       } else {
  //         this.totalEmployee = this.rowData[i].Count;
  //       }
  //     }
  //   });
  // }
  onTableDataChange(event: any) {
    this.page = event;
    this.fetchTimeSheet();
  }
  onTableSizeChange(event: any): void {
    this.tableSize = event.value;
    this.page = 1;
    this.fetchTimeSheet();
  }
  isDelete(data: any) {
    if (data == true) return 'Active';
    else return 'Inactive';
  }
  checkAllCheckBox(ev: any) {
    if (this.allcheck) {
      this.btnshw = false;
      this.countb = 0;
      this.allcheck = false;
      this.timeSheetData.forEach(
        (x: { checked: any }) => (x.checked = ev.target.checked)
      );
    } else {
      this.allcheck = true;
      this.countb = this.timeSheetData.length;
      this.btnshw = true;
      this.timeSheetData.forEach(
        (x: { checked: any }) => (x.checked = ev.target.checked)
      );
    }
  }
  public addToSelectedElements(element: any, event: any) {
    if (event) {
      this.checkAndAddElement(element);
      this.countb++;
    } else {
      this.checkAndRemoveElement(element);
      this.countb--;
    }
  }

  public checkAndAddElement(element: any): void {
    this.selectedElements.push(element);
  }

  public checkAndRemoveElement(element: any): void {
    const filteredArray = this.selectedElements.filter((object: any) => {
      return object.EmployeeId !== element.EmployeeId;
    });
    this.selectedElements = filteredArray;
  }
  isNullOrEmpty = (str: string | any[]) => {
    return !str || 0 === str.length;
  };
  isAllCheckBoxChecked() {
    if (!this.isNullOrEmpty) {
      return this.timeSheetData.every((p: { checked: any }) => p.checked);
    }
  }
  menu() {
    this.showMenu = true;
  }
  closemenu() {
    this.showMenu = false;
  }
  countc(c: any) {
    if (!c.checked) {
      c.checked = true;
      this.btnshw = true;
      this.countb++;
    } else {
      c.checked = false;
      this.countb--;
      if (this.countb == 0) {
        this.btnshw = false;
      }
    }
  }
  exportexcel() {
    let ele = document.getElementById('excel');
    const WS: XLXS.WorkSheet = XLXS.utils.table_to_sheet(ele);
    const WB: XLXS.WorkBook = XLXS.utils.book_new();
    XLXS.utils.book_append_sheet(WB, WS, 'sheet1');
    XLXS.writeFile(WB, this.fileName);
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
  public onDeleteEmployee() {
    let idArray: any = [];
    if (this.selectedElements) {
      idArray = this.selectedElements.map((object: any) => {
        return object.EmployeeId;
      });
    }
    if (this.selectedElements && this.selectedElements.length === 1) {
      let data = { "Ids": idArray }
       this.timeSheet.deleteTimesheet(data).subscribe((report: any) => {
        if (report.statusCode == 200) {
          this.toastr.success('Success!', 'Record deleted Successfully!');
          this.selectedElements.length = 0;
        }
        else{
          this.toastr.error('Error!', 'Error in delete!');
        }
      });
    } else {
      let data = { "Ids": idArray }
      this.timeSheet.deleteTimesheet(data).subscribe((report: any) => {
        if (report.statusCode == 200) {
          this.toastr.success('Success!', 'Record deleted Successfully!');
          this.selectedElements.length = 0;
        }
        else{
          this.toastr.error('Error!', 'Error in delete!');
        }
      });
    }
    this.reloadComponent();
  }
  reloadComponent() {
    this.router.routeReuseStrategy.shouldReuseRoute = () => false;
    this.router.onSameUrlNavigation = 'reload';
    this.router.navigate(['/list-employee']);
  }

}
