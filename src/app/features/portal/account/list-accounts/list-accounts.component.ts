import { Component,ElementRef,HostListener,ViewChild,AfterViewInit,OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AccountService } from 'src/app/shared/services/account/account.service';
import * as XLXS from 'xlsx';
@Component({
  selector: 'app-list-accounts',
  templateUrl: './list-accounts.component.html',
  styleUrls: ['./list-accounts.component.css'],
})
export class ListAccountsComponent implements OnInit {
  fileName = 'accountData.xlsx';
  rowData: any;
  totalRecords = 0;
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
  delid: number = 0;
  conDeletestatus: boolean = false;
  totalAccount = 0;
  activeAccount = 0;
  inactiveAccount = 0;
  searchValue:any=[];
  searchTextBox:boolean=false;
  recentSearch:any=[];
  recentSearchData:any=[];
  recentSearchIndex:any=0;
  selectedRow:any;
  public selectedElements: any = [];

  isSidebarOpen = false;
  countriesDetails: any;
  selectedValueCountry: string = '';
  applyfilters = false;
  expandedItems: number[] = []; // Array to store the indexes of expanded items
  @ViewChild('sidebar') sidebar!: ElementRef;

  @ViewChild('button') button!: ElementRef;

  constructor(
     private account: AccountService,
     private router: Router ,
     private toastr: ToastrService) {}
  ngOnInit() {
    this.fetchPosts();
    this.fetchAccountCounts();

    this.account.getCountries().subscribe((countriesData: any) => {
      this.countriesDetails = countriesData.data;
    });
  }
  fetchPosts(): void {
    let response = this.account.getAccounts();
    response.subscribe((report: any) => {
      this.rowData = report;
      this.totalRecords = report.length;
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
      return object.AccountId !== element.AccountId;
    });
    this.selectedElements = filteredArray;
    console.log("this.selectedElements",this.selectedElements)
  }

  checkAllCheckBox(event: any) {
    if (event.target.checked) {
      this.rowData.forEach((element:any) => {
        if (!this.selectedElements.some((el:any) => el.AccountId === element.AccountId)) {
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
  }

  isElementSelected(element: any) {
    return this.selectedElements.some((el:any) => el.AccountId === element.AccountId);
  }

  isNullOrEmpty = (str: string | any[]) => {
    return !str || 0 === str.length;
  };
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
  itemcount(): any {
    if (this.page > 1) {
      let f = this.page * 10 - 9;
      let l = this.page * 10;
      return f + '-' + l;
    } else {
      return '01-10';
    }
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
suggestion(FilterValue: string){
  this.searchValue=[];
  if(FilterValue.length>1){
    this.searchTextBox=true;
    let searchData=FilterValue.toLowerCase();
    this.searchValue=this.rowData.filter((ele:any) => {
      return ele.Name.toLowerCase().match(searchData);
    });
    this.searchTextBox=true;
    let rSearchData=FilterValue.toLowerCase();
    this.recentSearchData=this.recentSearch.filter((ele:any) => {
      return ele.Name.toLowerCase().match(rSearchData);
    });
  }
}
selectSearch(value:any){
this.searchText=value.Name;
this.searchTextBox=false;
this.recentSearch[this.recentSearchIndex]=value;
this.recentSearchIndex=this.recentSearchIndex+1;
}

public goToAddProject(element: any): void {
  localStorage.setItem("SelectedAccount",element.AccountId);
  this.router.navigate(['/add-edit-project'],{state: {selectedAccount: element}});
}
public onDeletePractices() {
  let idArray: any = [];
  if (this.selectedElements) {
    idArray = this.selectedElements.map((object: any) => {
      return object.AccountId;
    });
  }
  if (this.selectedElements && this.selectedElements.length === 1) {
    let data = { "Ids": idArray }
    let reps = this.account.deleteAccount(data);
    reps.subscribe((report: any) => {
      if (report.statusCode == 200) {
        this.toastr.success('Success!', 'Record deleted Successfully!');
        this.fetchPosts();

        this.selectedElements.length = 0;
        this.reloadComponent();
      }
      else{
        this.toastr.error('Error!', 'Error in delete!');
      }
    });
  } else {
    let data = { "Ids": idArray }
    let reps = this.account.deleteAccount(data);
    reps.subscribe((report: any) => {
      if (report.statusCode == 200) {
        this.toastr.success('Success!', 'Record deleted Successfully!');
        this.selectedElements.length = 0;
        this.reloadComponent();
      }
      else{
        this.toastr.error('Error!', 'Error in delete!');
      }
    });
  }
}
reloadComponent() {
  this.router.routeReuseStrategy.shouldReuseRoute = () => false;
  this.router.onSameUrlNavigation = 'reload';
  this.router.navigate(['/list-accounts']);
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
  this.isSidebarOpen = false;
  this.applyfilters = true;
  this.rowData = this.rowData.filter((object: any) => {
      return object.CountryName === this.selectedValueCountry; 
  });
}

ngAfterViewInit() {
  // Make sure that the @ViewChild properties are initialized before using them
  if (this.sidebar && this.button && this.sidebar.nativeElement && this.button.nativeElement) {
    this.sidebar.nativeElement.style.transition = 'left 0.3s ease';
  }
}

toggleItem(index: number): void {
  const position = this.expandedItems.indexOf(index);
  if (position !== -1) {
    this.expandedItems.splice(position, 1);
  } else {
    this.expandedItems.push(index);
  }
}

getContentWidthCountry(): number {
  const contentWidth = this.selectedValueCountry.length * 14; 
  const minWidth = 90; 
  return Math.max(contentWidth, minWidth);
}

clearAllFilters() {
  this.selectedValueCountry = '';

  this.reloadComponent();
}
onCancelSelectionCountry() {
  this.selectedValueCountry = '';
}
}
