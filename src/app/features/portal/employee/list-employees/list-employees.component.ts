import { Component,ElementRef,HostListener,ViewChild,AfterViewInit,OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { EmployeeService } from 'src/app/shared/services/employee/employee.service';
import * as XLXS from 'xlsx';
@Component({
  selector: 'app-list-employees',
  templateUrl: './list-employees.component.html',
  styleUrls: ['./list-employees.component.css'],
})

export class ListEmployeesComponent implements OnInit {
  fileName = 'employeesData.xlsx';
  employeeData: any;
  searchText: any;
  searchText1: any;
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
  totalEmployee = 0;
  activeEmployee = 0;
  inactiveEmployee = 0;
  selectedRow: any;
  rowData: any = [];
  public selectedElements: any = [];
  searchValue: any = [];
  searchTextBox: boolean = false;
  recentSearch: any = [];
  recentSearchData: any = [];
  recentSearchIndex: any = 0;
  isEmployee: boolean = false;
  isSidebarOpen = false;
  employeeTypeDeatils: any;
  employeeDesignationDeatils: any;
  subPracticeDetails: any;
  revisedLocationDetails: any;
  selectedValueType: string = '';
  selectedValueLocation: string = '';
  selectedValueExperience: string = '';
  selectedValueDesignation: string = '';
  selectedValueSubPractice: string = '';
  applyfilters = false;
  substrings: string[] = [];
  expandedItems: number[] = []; // Array to store the indexes of expanded items
  @ViewChild('sidebar') sidebar!: ElementRef;

  @ViewChild('button') button!: ElementRef;
 
  constructor(private employee: EmployeeService,
    private toastr: ToastrService,
    private router: Router
  ) {
    let role = localStorage.getItem('role');
    this.isEmployee = role === 'Employee';
  }
  ngOnInit(): void {
    this.fetchEmployees();
    this.FetchEmployeeCount();

    this.employee.getEmployeeType().subscribe((employeeTypeData: any) => {
      if (employeeTypeData.statusCode == 200) {
        this.employeeTypeDeatils = employeeTypeData.data;
      }
    });

    this.employee.getLocations().subscribe((locationData: any) => {
      this.revisedLocationDetails = locationData.data
    });

    this.employee.getDesignation().subscribe((DedignationData: any) => {
      this.employeeDesignationDeatils = DedignationData.data
    });

    this.employee.getSubPractices().subscribe((subPracticeData: any) => {
      this.subPracticeDetails = subPracticeData.data
    });
  }
  fetchEmployees(): void {
    let resport = this.employee.getEmployees();
    resport.subscribe((report: any) => {
      this.employeeData = report;
      //this.employeeData.sort((a:any, b:any) => b.EmployeeId - a.EmployeeId);

      this.rowData = report;
    });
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
  onTableDataChange(event: any) {
    this.page = event;
    this.fetchEmployees();
  }
  onTableSizeChange(event: any): void {
    this.tableSize = event.value;
    this.page = 1;
    this.fetchEmployees();
  }
  isDelete(data: any) {
    if (data == true) return 'Active';
    else return 'Inactive';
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
  selectSearch(value: any) {
    this.searchText = value.FirstName;
    this.searchTextBox = false;
    this.recentSearch[this.recentSearchIndex] = value;
    this.recentSearchIndex = this.recentSearchIndex + 1;
  }
  checkAllCheckBox(event: any) {
    setTimeout(() => {
      if (event.target.checked) {
        this.rowData.forEach((element: any) => {
          if (!this.selectedElements.some((el: any) => el.EmployeeId === element.EmployeeId)) {
            this.checkAndAddElement(element);
            this.countb++;
          }
        });
      } else {
        this.rowData.forEach((element: any) => {
          this.checkAndRemoveElement(element);
          this.countb--;
        });
      }
    }, 0);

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
    //console.log("this.selectedElements",this.selectedElements)
    this.selectedRow = this.selectedElements.length;
  }

  checkAndRemoveElement(element: any): void {
    const filteredArray = this.selectedElements.filter((object: any) => {
      return object.EmployeeId !== element.EmployeeId;
    });
    this.selectedElements = filteredArray;
    //console.log("this.selectedElements",this.selectedElements)
  }

  isElementSelected(element: any) {
    return this.selectedElements.some((el: any) => el.EmployeeId === element.EmployeeId);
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
      this.employee.deleteEmployee(data).subscribe((report: any) => {
        if (report.statusCode == 200) {
          this.toastr.success('Success!', 'Record deleted Successfully!');
          this.selectedElements.length = 0;
          this.FetchEmployeeCount();
          this.fetchEmployees();
          this.reloadComponent();
        }
        else {
          this.toastr.error('Error!', 'Error in delete!');
        }
      });
    } else {
      let data = { "Ids": idArray }
      this.employee.deleteEmployee(data).subscribe((report: any) => {
        if (report.statusCode == 200) {
          this.toastr.success('Success!', 'Record deleted Successfully!');
          this.selectedElements.length = 0;
          this.reloadComponent();
        }
        else {
          this.toastr.error('Error!', 'Error in delete!');
        }
      });
    }
  }
  reloadComponent() {
    this.router.routeReuseStrategy.shouldReuseRoute = () => false;
    this.router.onSameUrlNavigation = 'reload';
    this.router.navigate(['/list-employee']);
  } 

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    const targetElement = event.target as HTMLElement;
    const sidebarElement = this.sidebar.nativeElement;
    const buttonElement = this.button.nativeElement;
    // Check if the click target is neither inside the sidebar nor on the button
    if (this.isSidebarOpen && sidebarElement && buttonElement &&
      !sidebarElement.contains(targetElement) && !buttonElement.contains(targetElement)) {
      this.isSidebarOpen = false;
    }
  }

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }
  
  applyFilters() {
    this.substrings = this.selectedValueExperience.split('-');
    
    this.isSidebarOpen = false;
    this.applyfilters = true;
    this.employeeData = this.rowData.filter((object: any) => {
      if(this.selectedValueType.length > 0 && this.selectedValueLocation.length > 0)
      {
        return object.EmployeeType === this.selectedValueType && object.RevisedLocation === this.selectedValueLocation;
      }
      else if(this.selectedValueType.length > 0 && this.selectedValueDesignation.length > 0)
      {
        return object.EmployeeType === this.selectedValueType && object.Designation === this.selectedValueDesignation;
      }
      else if(this.selectedValueLocation.length > 0 && this.selectedValueDesignation.length > 0)
      {
        return object.RevisedLocation === this.selectedValueLocation && object.Designation === this.selectedValueDesignation;
      }
      else if(this.selectedValueType.length > 0 && this.selectedValueLocation.length > 0 && this.selectedValueDesignation.length > 0)
      {
        return object.EmployeeType === this.selectedValueType && object.RevisedLocation === this.selectedValueLocation && object.Designation === this.selectedValueDesignation;
      }
      else if(this.selectedValueExperience.length > 0 && this.selectedValueType.length > 0)
      {
          return (object.TotalExperience >= this.substrings[0] && object.TotalExperience <= this.substrings[1]) && object.EmployeeType === this.selectedValueType;
      }
      else if(this.selectedValueExperience.length > 0 && this.selectedValueLocation.length > 0)
      {
        return (object.TotalExperience >= this.substrings[0] && object.TotalExperience <= this.substrings[1]) && object.RevisedLocation === this.selectedValueLocation;
      }
      else if(this.selectedValueExperience.length > 0 && this.selectedValueDesignation.length > 0)
      {
        return (object.TotalExperience >= this.substrings[0] && object.TotalExperience <= this.substrings[1]) && object.Designation === this.selectedValueDesignation;
      }
      else if(this.selectedValueExperience.length > 0 && this.selectedValueType.length > 0 && this.selectedValueLocation.length > 0)
      {
        return (object.TotalExperience >= this.substrings[0] && object.TotalExperience <= this.substrings[1]) && object.EmployeeType === this.selectedValueType && object.RevisedLocation === this.selectedValueLocation;
      }
      else if(this.selectedValueExperience.length > 0 && this.selectedValueType.length > 0 && this.selectedValueDesignation.length > 0)
      {
        return (object.TotalExperience >= this.substrings[0] && object.TotalExperience <= this.substrings[1]) && object.EmployeeType === this.selectedValueType && object.Designation === this.selectedValueDesignation;
      }
      else if(this.selectedValueExperience.length > 0 && this.selectedValueLocation.length > 0 && this.selectedValueDesignation.length > 0)
      {
        return (object.TotalExperience >= this.substrings[0] && object.TotalExperience <= this.substrings[1]) && object.RevisedLocation === this.selectedValueLocation && object.Designation === this.selectedValueDesignation;
      }
      else if(this.selectedValueExperience.length > 0 && this.selectedValueType.length > 0 && this.selectedValueLocation.length > 0 && this.selectedValueDesignation.length > 0)
      {
        return (object.TotalExperience >= this.substrings[0] && object.TotalExperience <= this.substrings[1]) && object.EmployeeType === this.selectedValueType && object.RevisedLocation === this.selectedValueLocation && object.Designation === this.selectedValueDesignation;
      }
      else if(this.selectedValueSubPractice.length > 0 && this.selectedValueDesignation.length > 0)
      {
        return object.SubPracticeName === this.selectedValueSubPractice && object.Designation === this.selectedValueDesignation;
      }
      else if(this.selectedValueSubPractice.length > 0 && this.selectedValueType.length > 0)
      {
        return object.SubPracticeName === this.selectedValueSubPractice && object.EmployeeType === this.selectedValueType;
      }
      else if(this.selectedValueSubPractice.length > 0 && this.selectedValueLocation.length > 0)
      {
        return object.SubPracticeName === this.selectedValueSubPractice && object.RevisedLocation === this.selectedValueLocation;
      }
      else if(this.selectedValueSubPractice.length > 0 && this.selectedValueExperience.length > 0)
      {
        return object.SubPracticeName === this.selectedValueSubPractice && (object.TotalExperience >= this.substrings[0] && object.TotalExperience <= this.substrings[1]);
      }
      else
      {
        return object.EmployeeType === this.selectedValueType || object.RevisedLocation === this.selectedValueLocation || object.Dedignation === this.selectedValueDesignation || (object.TotalExperience >= this.substrings[0] && object.TotalExperience <= this.substrings[1]) || object.SubPracticeName === this.selectedValueSubPractice;
      }
    });
  }
  
  ngAfterViewInit() {
    // Make sure that the @ViewChild properties are initialized before using them
    if (this.sidebar && this.button && this.sidebar.nativeElement && this.button.nativeElement) {
      this.sidebar.nativeElement.style.transition = 'left 0.3s ease';
    }
  }
  
  checkboxes: any[] = [
    { label: '0-1', value: '0-1' },
    { label: '1-6', value: '1-6' },
    { label: '6-12', value: '6-12' },
    { label: '12-50', value: '12-50' },
  ];

  toggleItem(index: number): void {
    const position = this.expandedItems.indexOf(index);
    if (position !== -1) {
      this.expandedItems.splice(position, 1);
    } else {
      this.expandedItems.push(index);
    }
  }

  getContentWidthType(): number {
    const contentWidth = this.selectedValueType.length * 14; 
    const minWidth = 90; 
    return Math.max(contentWidth, minWidth);
  }
  getContentWidthLocation(): number {
    const contentWidth = this.selectedValueLocation.length * 14; 
    const minWidth = 90;
    return Math.max(contentWidth, minWidth);
  }
  getContentWidthDesignation(): number {
    const contentWidth = this.selectedValueDesignation.length * 14; 
    const minWidth = 90;
    return Math.max(contentWidth, minWidth);
  }
  getContentWidthExperience(): number {
    const contentWidth = this.selectedValueExperience.length * 14;
    const minWidth = 90;
    return Math.max(contentWidth, minWidth);
  }
  getContentWidthSubPractice(): number {
    const contentWidth = this.selectedValueSubPractice.length * 14;
    const minWidth = 90;
    return Math.max(contentWidth, minWidth);
  }

  clearAllFilters() {
    this.selectedValueType = '';
    this.selectedValueLocation = '';
    this.selectedValueDesignation = '';
    this.selectedValueExperience = '';
    this.selectedValueSubPractice = '';

    this.reloadComponent();
  }
  onCancelSelectionType() {
    this.selectedValueType = '';
  }
  onCancelSelectionLocation() {
    this.selectedValueLocation = '';
  }
  onCancelSelectionDesignation() {
    this.selectedValueDesignation = '';
  }
  onCancelSelectionExperience() {
    this.selectedValueExperience = '';
  }
  onCancelSelectionSubPractice() {
    this.selectedValueSubPractice = '';
  }
}