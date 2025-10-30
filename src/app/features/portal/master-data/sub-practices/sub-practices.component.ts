import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { APP_CONSTANTS } from 'src/app/shared/constants';
import { PracticesService } from 'src/app/shared/services/practices/practices.service';
import { SubPracticeService } from 'src/app/shared/services/Sub-practice/sub-practice.service';
import * as XLXS from 'xlsx';
@Component({
  selector: 'app-sub-practices',
  templateUrl: './sub-practices.component.html',
  styleUrls: ['./sub-practices.component.css'],
})
export class SubPracticesComponent implements OnInit {
  public fileName = 'subpracticeData.xlsx';
  public subpracticeForm: any;
  public submitted: boolean = false;
  public subpracticeHeadDetails: any = [];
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
  public totalRecords = 0;
  public activeAccount = 0;
  public inactiveAccount = 0;
  public mode = APP_CONSTANTS.create;
  public key: string = 'rowData.name';
  public reverse: boolean = false;
  public key1: string = 'rowData.isDeleted';
  public practiceDetails: any = [];
  public alert: boolean = false;
  public message: any;
  public subpracticeData: any = [];
  public selectedElements: any = [];
  public SubPracticeId: number = 0;
  selectedRow:any;
  searchValue:any=[];
  searchTextBox:boolean=false;
  recentSearch:any=[];
  recentSearchData:any=[];
  recentSearchIndex:any=0;
  @Input() currentSelectedTab: any;

  constructor(
    public formBuilder: FormBuilder,
    public subpracticesService: SubPracticeService,
    private practiceService: PracticesService,
    private toastr: ToastrService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.initializePracticeForm();
    this.fetchPosts();
    this.getPracticeDetails();
  }

  public initializePracticeForm(): void {
    this.subpracticeForm = this.formBuilder.group({
      Name: new FormControl('', [Validators.required, Validators.pattern(/^[a-zA-Z-&. ]*$/),Validators.maxLength(100)]),
      PracticeId: [APP_CONSTANTS.defaultNumber, Validators.required],
      Description: [APP_CONSTANTS.emptyString,Validators.maxLength(200)],
    });
  }

  public getPracticeDetails(): void {
    this.practiceService
      .getPracticesDetails()
      .subscribe((practiceData: any) => {
        this.practiceDetails = practiceData;
      });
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

  public isDelete(data: any) {
    if (data == true) return 'Inactive';
    else return 'Active';
  }
  checkAllCheckBox(event: any) {
    if (event.target.checked) {
      this.rowData.forEach((element:any) => {
        if (!this.selectedElements.some((el:any) => el.SubPracticeId === element.SubPracticeId)) {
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
  public isNullOrEmpty = (str: string | any[]) => {
    return !str || 0 === str.length;
  };
  isAllCheckBoxChecked() {
    return this.rowData.length > 0 && this.selectedElements.length === this.rowData.length;
  }
  public menu(data: any) {
    this.delid = data;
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
    this.mode = APP_CONSTANTS.edit;
      this.SubPracticeId=recordToEdit;
    let response = this.subpracticesService.getSubPracticesById(recordToEdit);
    response.subscribe((res: any) => {
      this.subpracticeForm.patchValue(res.data);
    });
    this.mode = APP_CONSTANTS.edit;
    window.scrollTo(0, 0);
  }

  public onUpdatesubPracticeForm(): void {
    this.subpracticesService
      .editSubPractices(this.SubPracticeId, this.subpracticeForm.value)
      .subscribe((data) => {
        this.subpracticeData = data;
        if (this.subpracticeData.statusCode == 200) {
          this.toastr.success('Success!', 'Record Updated Successfully!');
          this.reloadComponent();
        } else {
          this.toastr.error('error', 'Error in Update!');
        }
      });
  }

  public sorts(key: any) {
    this.key = key;
    this.reverse = !this.reverse;
  }

  public countc(c: any) {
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
    let response = this.subpracticesService.getSubPractices();
    response.subscribe((report: any) => {
      this.rowData = report.data;
      this.totalRecords = report.data.length;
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
    this.subpracticeForm.patchValue({
      Name: APP_CONSTANTS.emptyString,
      subPracticeHead: APP_CONSTANTS.defaultNumber,
      Description: APP_CONSTANTS.emptyString,
      PracticeId: 0
    });
    this.subpracticeForm.markAsUntouched();
    this.mode = APP_CONSTANTS.create;
  }

  public onSubmitSubPracticeForm(): void {
    this.submitted = true;

    if (this.subpracticeForm.invalid) {
      return;
    }
    if (this.mode === APP_CONSTANTS.edit) {
      this.onUpdatesubPracticeForm();
      this.mode = APP_CONSTANTS.create;
    } else {
      this.onAddsubPracticeForm();
      this.mode = APP_CONSTANTS.create;
    }
  }

  public onAddsubPracticeForm(): void {
    this.subpracticesService
      .addSubPractices(this.subpracticeForm.value)
       .subscribe((data) => {
        this.subpracticeData = data;
        if(this.subpracticeData.statusCode == 200) {
          this.toastr.success('Success!', 'Record Added Successfully!');
          this.reloadComponent();
        }
        else {
          this.toastr.error('Error', 'Sub Practice Name Already Exits!');
        }
       });
  }


  public deleteSubPractices() {
    let idArray = [];
    if (this.selectedElements) {
      idArray = this.selectedElements.map((object: any) => {
        return object.SubPracticeId;
      });
    }
    if (this.selectedElements && this.selectedElements.length === 1) {
      let data = { Ids: idArray };
      let reps = this.subpracticesService.deleteSubPractices(data);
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
    } else {
      let data = { Ids: idArray };
      let reps = this.subpracticesService.deleteSubPractices(data);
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
    this.router.navigate(['/master-data']);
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
      return object.SubPracticeId !== element.SubPracticeId;
    });
    this.selectedElements = filteredArray;
    console.log("this.selectedElements",this.selectedElements)
  }

  isElementSelected(element: any) {
    return this.selectedElements.some((el:any) => el.SubPracticeId === element.SubPracticeId);
  }

  Space(event: any) {
    if (event.target.selectionStart === 0 && event.code === "Space") {
      event.preventDefault();
    }
  }
}
