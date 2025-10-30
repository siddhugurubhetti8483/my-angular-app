import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { APP_CONSTANTS } from 'src/app/shared/constants';
import { ProjectStatusService } from 'src/app/shared/services/project-status-service/project-status.service';

import * as XLXS from 'xlsx';
@Component({
  selector: 'app-project-status',
  templateUrl: './project-status.component.html',
  styleUrls: ['./project-status.component.css']
})
export class ProjectStatusComponent implements OnInit {
    public fileName = 'ProjectStatusData.xlsx';
    public practiceForm: any;
    public totalRecords = 0;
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
    public mode = APP_CONSTANTS.create;
    public key: string = 'rowData.name';
    public reverse: boolean = false;
    public key1: string = 'rowData.isDeleted';
    public projectStatusData:any;
    public editId:number=0;
    public selectedElements: any = [];
    selectedRow:any;
    recentSearchIndex:any=0;
    recentSearch:any=[];
    recentSearchData:any=[];
    searchTable:any=[];
    searchTextBox:boolean=false;
    searchValue:any=[];
    @Input() currentSelectedTab: any;

    constructor(public formBuilder: FormBuilder,
      public projectStatusService:ProjectStatusService,
      private toastr: ToastrService,
      private router: Router
      ) {}

    ngOnInit(): void {
      this.initializeProjectStatusForm();
      this.fetchPosts();
    }

    public initializeProjectStatusForm(): void {
      this.practiceForm = this.formBuilder.group({
        Status: [APP_CONSTANTS.emptyString, [Validators.required, Validators.pattern('^[a-zA-z]+$')]],
      });
    }
    suggestion(FilterValue: string){
      this.searchValue=[];
      if(FilterValue.length>1){
        this.searchTextBox=true;
        let searchData=FilterValue.toLowerCase();
        this.searchValue=this.rowData.filter((ele:any) => {
          return ele.Status.toLowerCase().match(searchData);
        });
        this.searchTextBox=true;
        let rSearchData=FilterValue.toLowerCase();
        this.recentSearchData=this.recentSearch.filter((ele:any) => {
          return ele.Status.toLowerCase().match(rSearchData);
        });
      }
    }
    selectSearch(value:any){
    this.searchText=value.Status;
    this.searchTextBox=false;
    this.recentSearch[this.recentSearchIndex]=value;
    this.recentSearchIndex=this.recentSearchIndex+1;
    }
    public exportexcel(): void {
      let ele = document.getElementById('excel');
      const WS: XLXS.WorkSheet = XLXS.utils.table_to_sheet(ele);
      const WB: XLXS.WorkBook = XLXS.utils.book_new();
      XLXS.utils.book_append_sheet(WB, WS, 'sheet1');
      XLXS.writeFile(WB, this.fileName);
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
        return object.StatusId !== element.StatusId;
      });
      this.selectedElements = filteredArray;
      console.log("this.selectedElements",this.selectedElements)
    }

    public isDelete(data: any) {
      if (data == true) return 'Inactive';
      else return 'Active';
    }
    checkAllCheckBox(event: any) {
      if (event.target.checked) {
        this.rowData.forEach((element:any) => {
          if (!this.selectedElements.some((el:any) => el.StatusId === element.StatusId)) {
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
      return this.selectedElements.some((el:any) => el.StatusId === element.StatusId);
    }
    public isNullOrEmpty = (str: string | any[]) => {
      return !str || 0 === str.length;
    };
    isAllCheckBoxChecked() {
      return this.rowData.length > 0 && this.selectedElements.length === this.rowData.length;
    }

    public sort(key: any) {
      this.key = key;
      this.reverse = !this.reverse;
    }

    public onEditRecord(recordToEdit: any): void {
      this.mode = APP_CONSTANTS.edit;
      this.editId=recordToEdit;
      let response= this.projectStatusService.getProjectStatuById(recordToEdit);
      response.subscribe((res:any)=> {
      this.practiceForm.patchValue(res.data)
    });
      this.mode = APP_CONSTANTS.edit;
      window.scrollTo(0,0);
    }

    public onUpdatePracticeForm(): void {
      this.projectStatusService.editProjectStatus(this.editId,this.practiceForm.value)
      .subscribe((data) => {   
        this.projectStatusData = data;
        if(this.projectStatusData.Success == true)
        {
          this.toastr.success('Success!', 'Record Updated Successfully!');
          this.reloadComponent();
        }
        else if(this.projectStatusData.Success == false)
        {
          this.toastr.error('Error', 'Project Status Already Exits!');
        }
      });
    }
    public onCreatePracticeForm(): void {
      this.projectStatusService.addProjectStatus(this.practiceForm.value)
      .subscribe((data) => {
        this.projectStatusData = data;
        if(this.projectStatusData.Success == true)
        {
          this.toastr.success('Success!', 'Record Added Successfully!');
          this.reloadComponent();
        }
        else if(this.projectStatusData.Success == false)
        {
          this.toastr.error('Error', 'Project Status Already Exits!');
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
    let response = this.projectStatusService.getProjectstatus();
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
    this.practiceForm.patchValue({
       Status:APP_CONSTANTS.emptyString,
        // Name: APP_CONSTANTS.emptyString,
        // PracticeHead: APP_CONSTANTS.defaultNumber,
        // Description: APP_CONSTANTS.emptyString,
    });
    this.practiceForm.markAsUntouched();
    this.mode = APP_CONSTANTS.create;
  }

    public onSubmitPracticeForm(): void {
      this.submitted = true;
      if (this.practiceForm.invalid) {
        return;
      }
      if(this.mode===APP_CONSTANTS.edit)
      {
       this.onUpdatePracticeForm()
       this.mode = APP_CONSTANTS.create;
      }
      else{
      this.onCreatePracticeForm()
      this.mode = APP_CONSTANTS.create;
      }
     }
     public onDeletePractices() {
      let idArray = [];
      if (this.selectedElements) {
         idArray = this.selectedElements.map((object: any) => {
          return object.StatusId;
        });
      }
      if (this.selectedElements && this.selectedElements.length === 1) {
        let data = { "Ids": idArray }
        let reps = this.projectStatusService.deleteProjectStatus(data);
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
        let data = { "Ids": idArray }
        let reps = this.projectStatusService.deleteProjectStatus(data);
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
    Space(event: any) {
      if (event.target.selectionStart === 0 && event.code === "Space") {
        event.preventDefault();
      }
    }
  }

