import { Component, OnInit } from '@angular/core';
import { AccountService } from 'src/app/shared/services/account/account.service';
import { EmployeeService } from 'src/app/shared/services/employee/employee.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  employeeData: any;
  hoveredIndex: any;
  searchText: any;
  page: number = 1;
  count: number = 0;
  tableSize: number = 10;
  totalAccount: number = 0;
  tableSizes: any = [10, 20, 50, 100];
  activeEmployee = 0;
  inactiveEmployee = 0;
  rowData: any = [];
  totalEmployee = 0;
  activeAccount = 0;
  inactiveAccount = 0;
  countb: number = 0;
  selectedRow:any;
  searchValue:any=[];
  searchTextBox:boolean=false;
  recentSearch:any=[];
  recentSearchData:any=[];
  recentSearchIndex:any=0;
  public selectedElements: any = [];
  constructor(private employee: EmployeeService, private account: AccountService,) { }

  ngOnInit(): void {
    this.fetchEmployees();
    this.FetchEmployeeCount();
    this.fetchAccountCounts()
  }
  fetchEmployees(): void {
    let resport = this.employee.getEmployees();
    resport.subscribe((report: any) => {
      this.employeeData = report;
      this.rowData = report;
    });
  }

  key: string = 'rowData.Name';
  reverse: boolean = false;
  sort(key: any) {
    this.key = key;
    this.reverse = !this.reverse;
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
  FetchEmployeeCount(): void {
    let resp = this.employee.getEmployeeCount();

    resp.subscribe((report: any) => {
      this.rowData = report;

      for (let i = 0; i < this.rowData.length; i++) {
        if (this.rowData[i].Type === 'ActiveEmployees') {
          this.activeEmployee = this.rowData[i].Count;
        } else if (this.rowData[i].Type === 'InActiveEmployees') {
          this.inactiveEmployee = this.rowData[i].Count;
        } else {
          this.totalEmployee = this.rowData[i].Count;
        }
      }
    });
  }
  fetchAccountCounts(): void {
    let resp = this.account.getAccountCounts();
    resp.subscribe((report: any) => {
      let rowData = report;
      for (let i = 0; i < rowData.length; i++) {
        if (rowData[i].Type === 'ActiveAccounts') {
          this.activeAccount = rowData[i].Count;
        } else if (rowData[i].Type === 'InActiveAccounts') {
          this.inactiveAccount = rowData[i].Count;
        } else {
          this.totalAccount = rowData[i].Count;
        }
      }
    });
  }
  onTableDataChange(event: any) {
    this.page = event;
    this.fetchEmployees();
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
    console.log("this.selectedElements",this.selectedElements)
    this.selectedRow = this.selectedElements.length;
  }

  checkAndRemoveElement(element: any): void {
    const filteredArray = this.selectedElements.filter((object: any) => {
      return object.EmployeeId !== element.EmployeeId;
    });
    this.selectedElements = filteredArray;
    console.log("this.selectedElements",this.selectedElements)
  }

  isElementSelected(element: any) {
    return this.selectedElements.some((el:any) => el.EmployeeId === element.EmployeeId);
  }
  checkAllCheckBox(event: any) {
    setTimeout(() => {
      if (event.target.checked) {
        this.rowData.forEach((element:any) => {
          if (!this.selectedElements.some((el:any) => el.EmployeeId === element.EmployeeId)) {
            this.checkAndAddElement(element);
            this.countb++;
          }
        });
      } else {
        this.rowData.forEach((element:any) => {
          this.checkAndRemoveElement(element);
          this.countb--;
        });
      }
    }, 0);
   
  }
  isAllCheckBoxChecked() {
    return this.rowData.length > 0 && this.selectedElements.length === this.rowData.length;
  }
  suggestion(FilterValue: string) {
    this.searchValue = [];
    if (FilterValue.length > 1) {
      this.searchTextBox = true;
      let searchData = FilterValue.toLowerCase();
      this.searchValue = this.rowData.filter((ele: any) => {
        if (ele.FirstName) {
          return ele.FirstName.toLowerCase().match(searchData);
        }
        return false;
      });
      this.searchTextBox = true;
      let rSearchData = FilterValue.toLowerCase();
      this.recentSearchData = this.recentSearch.filter((ele: any) => {
        if (ele.FirstName) {
          return ele.FirstName.toLowerCase().match(rSearchData);
        }
        return false;
      });
    }
  }
  selectSearch(value:any){
  this.searchText=value.FirstName;
  this.searchTextBox=false;
  this.recentSearch[this.recentSearchIndex]=value;
  this.recentSearchIndex=this.recentSearchIndex+1;
  }

  isDelete(data: any) {
    if (data == true) return 'Active';
    else return 'Inactive';
  }
}
