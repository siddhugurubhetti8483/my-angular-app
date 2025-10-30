import { Component,ElementRef,HostListener,ViewChild,AfterViewInit,OnInit } from '@angular/core';
import { ProjectService } from 'src/app/shared/services/project/project.service';
import { AbstractControl, FormControl, FormGroup, Validators, } from '@angular/forms';
import * as XLXS from 'xlsx';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { AccountService } from 'src/app/shared/services/account/account.service';
@Component({
  selector: 'app-list-project',
  templateUrl: './list-project.component.html',
  styleUrls: ['./list-project.component.css'],
})
export class ListProjectComponent implements OnInit {
  fileName = 'projectData.xlsx';
  TotalProjects = 0;
  ActiveProjects = 0;
  InActiveProjects = 0;
  rowData: any = [];
  projectData: any = [];
  rowDataProjectCount: any = [];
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
  searchValue:any=[];
  searchTextBox:boolean=false;
  recentSearch:any=[];
  recentSearchData:any=[];
  recentSearchIndex:any=0;
  public selectedElements: any = [];
  isSidebarOpen = false;
  accountDetails: any = [];
  practiceDetails: any = [];
  costingDetails: any = [];
  employeeDetails: any = [];
  selectedValueAccount: string = '';
  selectedValueProjectManager: string = '';
  selectedValueExperience: string = '';
  selectedValuePractice: string = '';
  selectedValueProjectCostingType: string = '';
  applyfilters = false;
  substrings: string[] = [];
  expandedItems: number[] = []; // Array to store the indexes of expanded items
  startDate: string = '';
  endDate: string = '';
  StartDate: string = '';
  EndDate: string = '';

  @ViewChild('sidebar') sidebar!: ElementRef;

  @ViewChild('button') button!: ElementRef;

  constructor(private project: ProjectService, private accountService: AccountService, private toastr: ToastrService, private router: Router) { }

  ngOnInit(): void {
    this.fetchPosts();
    this.fetchProjects();
    this.accountService.getAccountDetails().subscribe((accountData: any) => {
      this.accountDetails = accountData;
    });
    this.project.getPracticeDetails().subscribe((practiceData: any) => {
      this.practiceDetails = [];
      this.practiceDetails = practiceData
    });
    this.project.getProjectCostingDetails().subscribe((costingData: any) => {
      this.costingDetails = costingData.data;
    });
    this.project.getEmployeeDetails().subscribe((employeeData: any) => {
      this.employeeDetails = employeeData
    });
  }

  fetchProjects(): void {
    let resp = this.project.getProjectCounts();

    resp.subscribe((report: any) => {
      this.rowDataProjectCount = report;

      for (let i = 0; i < this.rowDataProjectCount.length; i++) {
        if (this.rowDataProjectCount[i].Type === 'ActiveProjects') {
          this.ActiveProjects = this.rowDataProjectCount[i].Count;
        } else if (this.rowDataProjectCount[i].Type === 'InActiveProjects') {
          this.InActiveProjects = this.rowDataProjectCount[i].Count;
        } else {
          this.TotalProjects = this.rowDataProjectCount[i].Count;
        }
      }
    });
  }

  fetchPosts(): void {
    let resp = this.project.project();
    resp.subscribe((report: any) => {
      this.rowData = report;
      this.projectData = report;
    });
  }

  onTableDataChange(event: any) {
    this.page = event;
    this.fetchPosts();
  }

  onTableSizeChange(event: any): void {
    this.tableSize = event.value;
    this.page = 1;
    this.fetchPosts();
  }

  isDelete(data: any) {
    if (data == true) return 'Inactive';
    else return 'Active';
  }

  suggestion(FilterValue: string){
  this.searchValue=[];
  if(FilterValue.length>1){
    this.searchTextBox=true;
    let searchData=FilterValue.toLowerCase();
    this.searchValue=this.rowData.filter((ele:any) => {
      return ele.ProjectName.toLowerCase().match(searchData);
    });
    this.searchTextBox=true;
    let rSearchData=FilterValue.toLowerCase();
    this.recentSearchData=this.recentSearch.filter((ele:any) => {
      return ele.ProjectName.toLowerCase().match(rSearchData);
    });
  }
  }

  selectSearch(value:any){
  this.searchText=value.ProjectName;
  this.searchTextBox=false;
  this.recentSearch[this.recentSearchIndex]=value;
  this.recentSearchIndex=this.recentSearchIndex+1;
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
      return object.ProjectId !== element.ProjectId;
    });
    this.selectedElements = filteredArray;
    console.log("this.selectedElements",this.selectedElements)
  }
  

  checkAllCheckBox(event: any) {
    if (event.target.checked) {
      this.rowData.forEach((project:any) => {
        if (!this.selectedElements.some((el:any) => el.ProjectId === project.ProjectId)) {
          this.checkAndAddElement(project);
          this.countb++;
        }
      });
    } else {
      this.rowData.forEach((project:any) => {
        this.checkAndRemoveElement(project);
        this.countb--;
      });
    }
  }
  isElementSelected(project: any) {
    return this.selectedElements.some((el:any) => el.ProjectId === project.ProjectId);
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
  isNullOrEmpty = (str: string | any[]) => {
    return !str || 0 === str.length;
  }

  isAllCheckBoxChecked() {
    return this.rowData.length > 0 && this.selectedElements.length === this.rowData.length;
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
 
  key: string = 'rowData.name';
  reverse: boolean = false;
  sort(key: any) {
    this.key = key;
    this.reverse = !this.reverse;
  }
  key1: string = 'rowData.isDeleted';
  sorts(key: any) {
    this.key = key;
    this.reverse = !this.reverse;
  }

  public onDeletePractices() {
    let idArray: any = [];
    if (this.selectedElements) {
      idArray = this.selectedElements.map((object: any) => {
        return object.ProjectId;
      });
    }
    if (this.selectedElements && this.selectedElements.length === 1) {
      let data = { "Ids": idArray }
      let reps = this.project.deleteProject(data);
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
      let reps = this.project.deleteProject(data);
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
    this.router.navigate(['/list-projects']);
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
    const [year, month, day] = this.startDate.split('-');
    this.StartDate = `${day}-${month}-${year}`;

    const [year1, month1, day1] = this.endDate.split('-');
    this.EndDate = `${day1}-${month1}-${year1}`;
    
    this.isSidebarOpen = false;
    this.applyfilters = true;

    this.projectData = this.rowData.filter((object: any) => {

      const startDate = this.parseDate(this.StartDate);
      const endDate = this.parseDate(this.EndDate);
      const objectStartDate = this.parseDate(object.StartDate);
      const objectEndDate = this.parseDate(object.EndDate);
      objectStartDate.setHours(0, 0, 0, 0);
      startDate.setHours(0, 0, 0, 0);
      
      if(this.selectedValueAccount.length > 0 && this.selectedValueProjectManager.length > 0)
      {
        return object.Account === this.selectedValueAccount && object.ManagerName === this.selectedValueProjectManager;
      }
      else if(this.selectedValueAccount.length > 0 && this.selectedValuePractice.length > 0)
      {
        return object.Account === this.selectedValueAccount && object.Practices === this.selectedValuePractice;
      }
      else if(this.selectedValueAccount.length > 0 && this.selectedValueProjectCostingType.length > 0)
      {
        return object.Account === this.selectedValueAccount && object.ProjectCostingType === this.selectedValueProjectCostingType;
      }
      else if(this.selectedValueProjectManager.length > 0 && this.selectedValueProjectCostingType.length > 0)
      {
        return object.ManagerName === this.selectedValueProjectManager && object.ProjectCostingType === this.selectedValueProjectCostingType;
      }
      else if(this.selectedValueProjectManager.length > 0 && this.selectedValuePractice.length > 0)
      {
        return object.ManagerName === this.selectedValueProjectManager && object.Practices === this.selectedValuePractice;
      }
      else if(this.selectedValuePractice.length > 0 && this.selectedValueProjectCostingType.length > 0)
      {
        return object.Practices === this.selectedValuePractice && object.ProjectCostingType === this.selectedValueProjectCostingType;
      }
      else
      {
        return object.Account === this.selectedValueAccount || object.ManagerName === this.selectedValueProjectManager || object.Practices === this.selectedValuePractice || (objectStartDate >= startDate && objectEndDate <= endDate) || object.ProjectCostingType === this.selectedValueProjectCostingType;
      }
    });
  }

  parseDate(dateString: string) {
    const parts = dateString.split('-');
    const day = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10) - 1; // Months are zero-based
    const year = parseInt(parts[2], 10);
    return new Date(year, month, day);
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

  getContentWidthAccount(): number {
    const contentWidth = this.selectedValueAccount.length * 14; 
    const minWidth = 90; 
    return Math.max(contentWidth, minWidth);
  }
  getContentWidthProjectManager(): number {
    const contentWidth = this.selectedValueProjectManager.length * 14; 
    const minWidth = 90;
    return Math.max(contentWidth, minWidth);
  }
  getContentWidthPractice(): number {
    const contentWidth = this.selectedValuePractice.length * 14; 
    const minWidth = 90;
    return Math.max(contentWidth, minWidth);
  }
  getContentWidthExperience(): number {
    const contentWidth = this.selectedValueExperience.length * 14;
    const minWidth = 90;
    return Math.max(contentWidth, minWidth);
  }
  getContentWidthProjectCostingType(): number {
    const contentWidth = this.selectedValueProjectCostingType.length * 14;
    const minWidth = 90;
    return Math.max(contentWidth, minWidth);
  }

  clearAllFilters() {
    this.selectedValueAccount = '';
    this.selectedValueProjectManager = '';
    this.selectedValuePractice = '';
    this.selectedValueExperience = '';
    this.selectedValueProjectCostingType = '';
    this.startDate = '';
    this.endDate = '';

    this.reloadComponent();
  }
  onCancelSelectionAccount() {
    this.selectedValueAccount = '';
  }
  onCancelSelectionProjectManager() {
    this.selectedValueProjectManager = '';
  }
  onCancelSelectionPractice() {
    this.selectedValuePractice = '';
  }
  onCancelSelectionDate() {
    this.startDate = '';
    this.endDate = '';
  }
  onCancelSelectionProjectCostingType() {
    this.selectedValueProjectCostingType = '';
  }
}
