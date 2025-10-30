import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { APP_CONSTANTS } from 'src/app/shared/constants';
import { AccountService } from 'src/app/shared/services/account/account.service';
import { PracticesService } from 'src/app/shared/services/practices/practices.service';
import * as XLXS from 'xlsx';
import { first } from 'rxjs';
@Component({
  selector: 'app-practices',
  templateUrl: './practices.component.html',
  styleUrls: ['./practices.component.css']
})
export class PracticesComponent implements OnInit {
  public fileName = 'practicesData.xlsx';
  public practiceForm: any;
  public filterForm: any;
  public submitted: boolean = false;
  public practiceHeadDetails: any = [];
  public rowData: any;
  public searchText: any;
  public page: number = 1;
  public count: number = 0;
  public tableSize: number = 10;
  public tableSizes: any = [10, 20, 50, 100];
  public hoveredIndex: any;
  public showMenu: boolean = false;
  public btnshw: boolean = false;
  public countb: number = 0;
  public allcheck: boolean = false;
  public delid: number = 0;
  public conDeletestatus: boolean = false;
  public totalRecords = 0;
  public activeAccount = 0;
  public inactiveAccount = 0;
  public mode = APP_CONSTANTS.create;
  public key: string = 'rowData.Name';
  public reverse: boolean = false;
  public key1: string = 'rowData.IsDeleted';
  public selectedElements: any = [];
  public recordBeingEdited: any = undefined;
  public showFilterBy: boolean = false;
  selectedRow:any;
  public currentlyClickedMenuItem: any;
  searchValue:any=[];
  searchTextBox:boolean=false;
  recentSearch:any=[];
  recentSearchData:any=[];
  recentSearchIndex:any=0;
  @Input() currentSelectedTab: any;


  constructor(public formBuilder: FormBuilder,
    public practicesService: PracticesService,
    private accountService: AccountService,
    private toastr: ToastrService,
    private router: Router) {}

  ngOnInit(): void {
    console.log(this.currentSelectedTab);
    this.initializePracticeForm();
    this.getPracticeHeadDetails();
    this.fetchPosts();
    // this.initializeFilterForm();
  }

  public initializePracticeForm(): void {
    this.practiceForm = this.formBuilder.group({
      PracticeId: [APP_CONSTANTS.defaultNumber],
      Name: [APP_CONSTANTS.emptyString, [Validators.required, Validators.pattern(/^[a-zA-Z-&. ]*$/),Validators.maxLength(100)]],
      Description: [APP_CONSTANTS.emptyString],
      PracticeHead: [APP_CONSTANTS.defaultNumber, Validators.required],
      IsDeleted: [APP_CONSTANTS.true]
    });
  }


  public onApplyFilter(): void {
    // this.submittedReg = true;
    // stop here if form is invalid
    if (this.filterForm.invalid) {
      return;
    }
    console.log(this.filterForm.value);
  }

  // public initializeFilterForm(): void {
  //   this.filterForm = this.formBuilder.group({
  //     ProjectName: [APP_CONSTANTS.emptyString],
  //     StartDate: [APP_CONSTANTS.null],
  //     EndDate: [APP_CONSTANTS.null]
  //   });
  // }

  public getPracticeHeadDetails(): void {
    this.practicesService.getPracticesHeadDeatils().subscribe((practiceHeadData: any) => {
      this.practiceHeadDetails = practiceHeadData.data;
    })
  }

  public exportexcel(): void {
    let ele = document.getElementById('excel');
    const WS: XLXS.WorkSheet = XLXS.utils.table_to_sheet(ele);
    const WB: XLXS.WorkBook = XLXS.utils.book_new();
    XLXS.utils.book_append_sheet(WB, WS, 'sheet1');
    XLXS.writeFile(WB, this.fileName);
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
      return object.PracticeId !== element.PracticeId;
    });
    this.selectedElements = filteredArray;
    console.log("this.selectedElements",this.selectedElements)
  }

  checkAllCheckBox(event: any) {
    if (event.target.checked) {
      this.rowData.forEach((element:any) => {
        if (!this.selectedElements.some((el:any) => el.PracticeId === element.PracticeId)) {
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
    return this.selectedElements.some((el:any) => el.PracticeId === element.PracticeId);
  }

  public isNullOrEmpty = (str: string | any[]) => {
    return !str || 0 === str.length;
  };
   isAllCheckBoxChecked() {
    return this.rowData.length > 0 && this.selectedElements.length === this.rowData.length;
  }
  public menu(data: any) {
    this.currentlyClickedMenuItem = data;
    this.showMenu = true;
  }
  public closemenu() {
    this.showMenu = false;
  }


  public sort(key: any) {
    this.key = key;
    this.reverse = !this.reverse;
  }

  public onEditRecord(recordToEdit: any): void {
    this.recordBeingEdited = recordToEdit;
    let practiceHeadDetails = this.practiceHeadDetails.filter((ele: any) => {
      // if (ele.PracticeId === recordToEdit['PracticeId']) {  Correct Logic when we get PracticeId from server

      if (ele.EmployeeId === recordToEdit['PracticeId']) {
        recordToEdit['PracticeHead'] = ele.EmployeeId;
        return ele;
      }
      return;
    });
    this.practiceForm.patchValue(recordToEdit);
    this.mode = APP_CONSTANTS.edit;
    window.scrollTo(0,0);
  }

  public onUpdatePracticeForm(): void {
    // Update Logic goes here
    this.mode = APP_CONSTANTS.edit;
    this.practiceForm.controls.PracticeId = this.recordBeingEdited?.['PracticeId'];
    this.practicesService.onUpdatePractices(this.practiceForm.value)
      .subscribe((data: any) => {
        // this.recordBeingEdited = undefined;
        // this.reloadComponent();
        if(data.Success == true)
          {
            this.recordBeingEdited = undefined;
            this.toastr.success('Success!', 'Record Updated Successfully!');
            this.reloadComponent();
          }else if(data.Success == false){
            this.recordBeingEdited = undefined;
            this.toastr.error('Error!', 'Practice Name Already Exits!');
          } 
      }, ((error: any) => {
        this.recordBeingEdited = undefined;
      }));
  }

  public sorts(key: any) {
    this.key = key;
    this.reverse = !this.reverse;
  }
  public conDelete() {
    if (this.delid > 0) {
      this.conDeletestatus = true;
    }
  }
  
  // public countc(c: any) {
  //   if (!c.checked) {
  //     c.checked = true;
  //     this.btnshw = true;
  //     this.countb++;
  //   } else {
  //     c.checked = false;
  //     this.countb--;
  //     if (this.countb == 0) {
  //       this.btnshw = false;
  //     }
  //   }
  // }

  public onTableDataChange(event: any) {
    this.page = event;
    this.fetchPosts();
  }
  public onTableSizeChange(event: any): void {
    this.tableSize = event.value;
    this.page = 1;
    this.fetchPosts();
  }

  public fetchPosts(): void {
    let response = this.practicesService.getPracticesDetails();
    response.subscribe((report: any) => {
      if (report.length) {
        this.rowData = report;
        this.totalRecords = report.length;
      }
    });
  }

  public itemcount(): any {
    if (this.page > 1) {
      let f = this.page * 10 - 9;
      let l = this.page * 10;
      return f + '-' + l;
    } else {
      return '01-10';
    }
  }

  public resetForm(): void {
    this.practiceForm.patchValue({
      Name: APP_CONSTANTS.emptyString,
      PracticeHead: APP_CONSTANTS.defaultNumber,
      Description: APP_CONSTANTS.emptyString,
    });
    this.practiceForm.markAsUntouched();
    this.mode = APP_CONSTANTS.create;
  }

  public onSubmitPracticeForm(): void {
    this.submitted = true;
    // stop here if form is invalid
    if (this.practiceForm.invalid) {
      return;
    }
    this.practicesService.onCreatePractices(this.practiceForm.value).pipe(first())
      .subscribe(
        (data: any) => {
          if(data.Success == true)
          {
            this.toastr.success('Success!', 'Record Added Successfully!');
            this.reloadComponent();
          }else if(data.Success == false){
            this.toastr.error('Error!', 'Practice Name Already Exits!');
          }      
        },
        (error: any) => {
          this.toastr.error('Error!', 'Practice Name Already Exits!');
        });
    this.mode = APP_CONSTANTS.create;
    // Continue with your logic
  }

  public onDeletePractices() {
    // Single Delete
    let idArray = [];
    if (this.selectedElements) {
      idArray = this.selectedElements.map((object: any) => {
        return object.PracticeId;
      });
    }
    if (this.selectedElements && this.selectedElements.length === 1) {
      let data = { "Ids": idArray }
      let reps = this.practicesService.deletePraticeMultiple(data);
      reps.subscribe((report: any) => {
        if (report.statusCode == 200) {
          this.reloadComponent();
          this.toastr.success('Success!', 'Record deleted Successfully!');
          this.selectedElements.length = 0;
        }
      else{
        this.toastr.error('Error!', 'Error in delete!');
      }
      });
    } else {
      let data = { "Ids": idArray }
      let reps = this.practicesService.deletePraticeMultiple(data);
      reps.subscribe((report: any) => {
        console.log(report);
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
  openApplyFilter(): void {
    this.showFilterBy = true;
  }
  public closeFilterBy(): void {
    this.showFilterBy = false;
  }


reloadComponent() {
  this.router.routeReuseStrategy.shouldReuseRoute = () => false;
  this.router.onSameUrlNavigation = 'reload';
  this.router.navigate(['/master-data']);
}
 Space(event: any) {
    if (event.target.selectionStart === 0 && event.code === "Space") {
      event.preventDefault();
    }
  }

}
