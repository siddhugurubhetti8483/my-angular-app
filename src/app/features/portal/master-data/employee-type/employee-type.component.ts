import { HttpHeaders } from '@angular/common/http';
import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { APP_CONSTANTS } from 'src/app/shared/constants';
import { EmployeeTypeService } from 'src/app/shared/services/employee-type/employee-type.service';
import * as XLXS from 'xlsx';


@Component({
  selector: 'app-EmployeeType',
  templateUrl: './employee-type.component.html',
  styleUrls: ['./employee-type.component.css'],
})
export class EmployeeTypeComponent implements OnInit {
  EmployeeTypeData: any;
  EmployeeType_Id: any;

  public fileName = 'practicesData.xlsx';
  public EmployeeTypeForm: any;
  public updateEmployeetypeByType: any;
  public submitted: boolean = false;
  public EmployeeTypeHeadDetails: any = [];
  public rowData: any;
  public employeeServiceTypes: any = [];
  public searchText: any;
  public page: number = 1;
  public count: number = 0;
  public tableSize: number = 10;
  public tableSizes: any = [10, 20, 50, 100];
  public hoveredIndex: any;
  public showMenu: boolean = false;
  public btnshw: boolean = false;
  public countb: number = 0;
  public isDeleteemployeeArray: any = [];
  selectedRow: any;
  selectedElements: any = [];
  recentSearchIndex: any = 0;
  recentSearch: any = [];
  recentSearchData: any = [];
  searchTable: any = [];
  searchTextBox: boolean = false;
  employeeTypeDeleteObject: any = {};
  searchValue:any=[];
  public allcheck: boolean = false;
  public delid: number = 0;
  public conDeletestatus: boolean = false;
  public totalRecords = 0;
  public activeAccount = 0;
  public inactiveAccount = 0;
  public mode = APP_CONSTANTS.create;
  public key: string = 'rowData.name';
  public reverse: boolean = false;
  public key1: string = 'rowData.isDeleted';
  public message: any = '';
  public userSelectedEmpTypes: any = [];
  public EmployeeTypeIDForEdit: any;
  @Input() currentSelectedTab: any;

  constructor(public formBuilder: FormBuilder,
    public toastr: ToastrService,
    private route: ActivatedRoute,
    public employeeTypeService: EmployeeTypeService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.fetchPosts();
    this.initializeEmployeeTypeForm();
    this.getEmployeeTypeHeadDetails();
  }

  public getEmployeeTypeHeadDetails(): void {
    this.employeeTypeService
      .getEmployeetypeDetails()
      .subscribe((EmployeeTypeHeadData: any) => {
        this.EmployeeTypeHeadDetails = EmployeeTypeHeadData;
      });
  }

  public resetForm(): void {
    this.EmployeeTypeForm.patchValue({
      Type: APP_CONSTANTS.emptyString,
      isdeleted: APP_CONSTANTS.false,
    });
    this.EmployeeTypeForm.markAsUntouched();
    this.mode = APP_CONSTANTS.create;
  }

  Space(event: any) {
    if (event.target.selectionStart === 0 && event.code === "Space") {
      event.preventDefault();
    }
  }
  public onReset(): void { }
  public initializeEmployeeTypeForm(): void {
    this.EmployeeTypeForm = this.formBuilder.group({
      Type: [APP_CONSTANTS.emptyString, [Validators.required, Validators.pattern(/^[a-zA-Z-&. ]*$/)]],
      isdeleted: [APP_CONSTANTS.false],
    });
  }

  public onUpdateEmployeeTypeForm(): void {
    this.mode = APP_CONSTANTS.create;
  }

  public onSubmitEmployeeTypeForm(currentEvent: any): void {
    this.submitted = true;
    if (this.EmployeeTypeForm.invalid) {
      return;
    }

    switch (currentEvent) {
      case APP_CONSTANTS.create: {
        let response = this.employeeTypeService.addEmployeeType(
          this.EmployeeTypeForm.value
        ).subscribe({
          next: (res: any) => {
            if (res.statusCode == 200) {
              this.toastr.success(res.message);
              this.reloadComponent();
            }
          },
          error: (err: any) => {

            this.toastr.error(err.error.message);

          }

        });

      }
        break;
      case APP_CONSTANTS.update: {
        let response = this.employeeTypeService.updateEmployeetypeByType(
          this.EmployeeTypeIDForEdit.EmployeeTypeId, this.EmployeeTypeForm.value
        );
        response.subscribe((report: any) => {
          if (report.data !== APP_CONSTANTS.null) {
            this.toastr.success(report.message);
            this.reloadComponent();
            this.rowData = response;
            this.fetchPosts();
            this.resetForm();
          } else {
            this.toastr.error(report.message);
          }

        });
      }
        break;

    }
  }
  reloadComponent() {
    this.router.routeReuseStrategy.shouldReuseRoute = () => false;
    this.router.onSameUrlNavigation = 'reload';
    this.router.navigate(['/master-data']);
  }
  public fetchPosts(): void {
    let response = this.employeeTypeService.getEmployeetypeDetails();
    response.subscribe((report: any) => {
      this.rowData = report.data;
      this.totalRecords = report.data.length;
    });
  }

  public exportexcel(): void {
    let ele = document.getElementById('excel');
    const WS: XLXS.WorkSheet = XLXS.utils.table_to_sheet(ele);
    const WB: XLXS.WorkBook = XLXS.utils.book_new();
    XLXS.utils.book_append_sheet(WB, WS, 'sheet1');
    XLXS.writeFile(WB, this.fileName);
  }

  checkAllCheckBox(event: any) {
    if (event.target.checked) {
      this.rowData.forEach((element: any) => {
        if (!this.selectedElements.some((el: any) => el.EmployeeTypeId === element.EmployeeTypeId)) {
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
  }

  isElementSelected(element: any) {
    return this.selectedElements.some((el: any) => el.EmployeeTypeId === element.EmployeeTypeId);
  }


  public sort(key: any) {
    this.key = key;
    this.reverse = !this.reverse;
  }

  public isNullOrEmpty = (str: string | any[]) => {
    return !str || 0 === str.length;
  };

  isAllCheckBoxChecked() {
    return this.rowData.length > 0 && this.selectedElements.length === this.rowData.length;
  }

  public sorts(key: any) {
    this.key = key;
    this.reverse = !this.reverse;
  }

  /* public countc(c: any) {
     if (!c.checked) {
       let typeObj =  {
         "id": c.EmployeeTypeId
       }
       this.userSelectedEmpTypes.push(typeObj)
       c.checked = true;
       this.btnshw = true;
       this.countb++;
     } else {
         const index = this.userSelectedEmpTypes.indexOf(c.EmployeeTypeId);
         if (index === -1) {
           return;
         }

         this.userSelectedEmpTypes.splice(index, 1);

       c.checked = false;
       this.countb--;
       if (this.countb == 0) {
         this.btnshw = false;
       }
     }
   }*/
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

  // public delete() {
  //   debugger;
  //   alert();
  //   let reps = this.employeeTypeService.deleteEmployeetypeByType('');
  //   reps.subscribe((report: any) => {
  //     if (report.statusCode == 200) {
  //       this.toastr.success('Success!', 'Record deleted Successfully!');
  //       this.delid = 0;
  //     }
  //   });
  // }
  public onEditRecord(recordToEdit: any): void {
    this.EmployeeTypeForm.patchValue(recordToEdit);
    this.mode = APP_CONSTANTS.edit;
    this.EmployeeTypeIDForEdit = recordToEdit;
    window.scrollTo(0, 0);

  }

  public closemenu() {
    this.showMenu = false;
  }
  public conDelete() {
    debugger;
    console.log('deled',this.delid)
    if (this.delid > 0) {
      this.conDeletestatus = true;

    }
  }
  // public deleteEmployeeType() {
  //   debugger;
  //   let res = this.employeeTypeService.deleteEmployeetypeByType(this.employeeTypeDeleteObject)
  //   res.subscribe((res) => {
  //     console.log('res',res);
  //     this.isDeleteemployeeArray.length = 0;
  //     this.toastr.success('Success!', 'Record deleted Successfully!');
  //     this.fetchPosts();
  //   })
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
    console.log("this.selectedElements", this.selectedElements)
    this.selectedRow = this.selectedElements.length;
  }

  checkAndRemoveElement(element: any): void {
    const filteredArray = this.selectedElements.filter((object: any) => {
      return object.EmployeeTypeId !== element.EmployeeTypeId;
    });
    this.selectedElements = filteredArray;
    console.log("this.selectedElements", this.selectedElements)
  }

  public isDelete(data: any) {
    if (data == true) return 'Inactive';
    else return 'Active';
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

  public menu(rowData: any): void {
    this.userSelectedEmpTypes = [];
    this.showMenu = true
  }

  suggestion(FilterValue: string){
    this.searchValue=[];
    if(FilterValue.length>1){
      this.searchTextBox=true;
      let searchData=FilterValue.toLowerCase();
      this.searchValue=this.rowData.filter((ele:any) => {
        return ele.Type.toLowerCase().match(searchData);
      });
      this.searchTextBox=true;
      let rSearchData=FilterValue.toLowerCase();
      this.recentSearchData=this.recentSearch.filter((ele:any) => {
        return ele.Type.toLowerCase().match(rSearchData);
      });
    }
    }

    selectSearch(value:any){
    this.searchText=value.Type;
    this.searchTextBox=false;
    this.recentSearch[this.recentSearchIndex]=value;
    this.recentSearchIndex=this.recentSearchIndex+1;
    }
  onChangeDeleteMultiplesEmployeeType(event: any) {
    const employeeTypeId = event.target.value;
    const isCheckBox = event.target.checked;
    if (isCheckBox == true) {
      this.isDeleteemployeeArray.push(employeeTypeId);
      this.employeeTypeDeleteObject = { "Ids": this.isDeleteemployeeArray };
    }
    else {
      for (var i = 0; i < this.isDeleteemployeeArray.length; i++) {
        if (this.isDeleteemployeeArray[i] == employeeTypeId && isCheckBox == false) {
          this.isDeleteemployeeArray.splice(i, 1);
        }
      }
    }
  }

  FilterCountryData(event: any) {
    var Filterdata = this.searchTable(event.target.value, this.EmployeeTypeHeadDetails());
    if (Filterdata.length > 0) {
      this.EmployeeTypeHeadDetails = Filterdata;

    }

    else {
    }
  }

  public onDeleteEmployeeType() {
    // Single Delete
    let idArray = [];
    if (this.selectedElements) {
      idArray = this.selectedElements.map((object: any) => {
        return object.EmployeeTypeId;
      });
    }
    if (this.selectedElements && this.selectedElements.length === 1) {
      let data = { "Ids": idArray }
      let reps = this.employeeTypeService.deleteMultipleEmployeeType(data);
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
      let reps = this.employeeTypeService.deleteMultipleEmployeeType(data);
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
}
