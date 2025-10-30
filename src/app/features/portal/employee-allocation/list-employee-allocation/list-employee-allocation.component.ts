import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { EmployeeallocationService } from 'src/app/shared/services/employee-allocation/employee-allocation.service';

import * as XLXS from 'xlsx';
@Component({
  selector: 'app-list-employee-allocation',
  templateUrl: './list-employee-allocation.component.html',
  styleUrls: ['./list-employee-allocation.component.css'],
})
export class ListEmployeeAllocationComponent implements OnInit {
  fileName = 'employeesData.xlsx';
  employeeData: any;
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
  totalAllocatedEmployee = 0;
  activeAllocatedEmployee = 0;
  inactiveAllocatedEmployee = 0;
  rowData: any = [];
  public selectedElements: any = [];
  constructor(private employeeAllocationService: EmployeeallocationService,
    private toastr: ToastrService,
    private router:Router
    ) {}
  ngOnInit(): void {
    this.fetchEmployees();
    this.fetchAllocatedEmp();
  }
  fetchEmployees(): void {
    let resport = this.employeeAllocationService.getEmployeeAllocation();
    resport.subscribe((report: any) => {
      this.employeeData = report;
    });
  }
  onTableDataChange(event: any) {
    this.page = event;
  }
  onTableSizeChange(event: any): void {
    this.tableSize = event.value;
    this.page = 1;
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
      this.employeeData.forEach(
        (x: { checked: any }) => (x.checked = ev.target.checked)
      );
    } else {
      this.allcheck = true;
      this.countb = this.employeeData.length;
      this.btnshw = true;
      this.employeeData.forEach(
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
      return object.AllocationId !== element.AllocationId;
    });
    this.selectedElements = filteredArray;
  }
  isNullOrEmpty = (str: string | any[]) => {
    return !str || 0 === str.length;
  };
  isAllCheckBoxChecked() {
    return this.rowData.length > 0 && this.selectedElements.length === this.rowData.length;
  }
  menu() {
    this.showMenu = true;
  }
  closemenu() {
    this.showMenu = false;
  }
  edit(data: any) {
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

  key: string = 'rowData.Name';
  reverse: boolean = false;
  sort(key: any) {
    this.key = key;
    this.reverse = !this.reverse;
  }
  key1: string = 'rowData.IsDeleted';
  sorts(key: any) {
    this.key = key;
    this.reverse = !this.reverse;
  }
  fetchAllocatedEmp(): void {
    let resp = this.employeeAllocationService.getAllocatedEMpCounts();

    resp.subscribe((report: any) => {
      this.rowData = report;
      this.activeAllocatedEmployee =
        this.rowData.data.ActiveEmployeesAllocationsCount;
      this.inactiveAllocatedEmployee =
        this.rowData.data.InactiveEmployeesAllocationsCount;
      this.totalAllocatedEmployee =
        this.rowData.data.TotalEmployeesAllocationsCount;
    });
  }
  public onDeleteEmployeeAllocate() {
    let idArray: any = [];
    if (this.selectedElements) {
      idArray = this.selectedElements.map((object: any) => {
        return object.AllocationId;
      });
    }
    if (this.selectedElements && this.selectedElements.length === 1) {
      let data = { "Ids": idArray }
      let reps = this.employeeAllocationService.deleteEmployeeAllocation(data);
      reps.subscribe((report: any) => {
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
      let reps = this.employeeAllocationService.deleteEmployeeAllocation(data);
      reps.subscribe((report: any) => {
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
    this.router.navigate(['/list-employee-allocation']);
  }
}
