import { Component, Input, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { APP_CONSTANTS } from 'src/app/shared/constants';
import { PracticesService } from 'src/app/shared/services/practices/practices.service';
import { ProjectCostingTypesService } from 'src/app/shared/services/project-costing-types/project-costing-types.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import * as XLXS from 'xlsx';
import { Router } from '@angular/router';

@Component({
  selector: 'app-project-costing-types',
  templateUrl: './project-costing-types.component.html',
  styleUrls: ['./project-costing-types.component.css']
})
export class ProjectCostingTypesComponent implements OnInit {

  public fileName = 'projectCostingData.xlsx';
  public projectCostingForm: any;
  public practiceDetails: any = [];
  public submitted: boolean = false;
  public rowData: any;
  public searchText: any;
  public page: number = 1;
  public count: number = 0;
  public totalProjectCostingTypeRecords = 0;
  public tableSize: number = 10;
  public tableSizes: any = [10, 20, 50, 100];
  public hoveredIndex: any;
  public showMenu: boolean = false;
  public btnshw: boolean = false;
  public countb: number = 0;
  public allcheck: boolean = false;
  public conDeletestatus: boolean = false;
  public mode = APP_CONSTANTS.create;
  public addmode: boolean = true;
  public key: string = 'rowData.name';
  public reverse: boolean = false;
  public key1: string = 'rowData.isDeleted';
  public projectCostData: any;
  public message: any;
  public ProjectCostingTypeId: number = 0;
  public selectedElements: any = [];
  selectedRow:any;
  recentSearchIndex:any=0;
  recentSearch:any=[];
  recentSearchData:any=[];
  searchTable:any=[];
  searchTextBox:boolean=false;
  searchValue:any=[];
  @Input() currentSelectedTab: any;

  constructor(
    public formBuilder: FormBuilder,
    private practiceService: PracticesService,
    public projectCostingService: ProjectCostingTypesService,
    private toastr: ToastrService,
    private router: Router
  ) { }

  ngOnInit(): void {

    this.initializeSkillSetForm();
    this.fetchPosts();
    this.getPracticeDetails();
  }

  public initializeSkillSetForm(): void {
    this.projectCostingForm = this.formBuilder.group({
      Name: [APP_CONSTANTS.emptyString,[Validators.required, Validators.pattern(/^[a-zA-Z-&. ]*$/)]],
      Description: [APP_CONSTANTS.emptyString]
    });
  }

  public getPracticeDetails(): void {
    this.practiceService.getPracticesDetails().subscribe((practiceData: any) => {
      this.practiceDetails = practiceData;
    })
  }

  public exportexcel(): void {
    let ele = document.getElementById('excel');
    const WS: XLXS.WorkSheet = XLXS.utils.table_to_sheet(ele);
    const WB: XLXS.WorkBook = XLXS.utils.book_new();
    XLXS.utils.book_append_sheet(WB, WS, 'sheet1');
    XLXS.writeFile(WB, this.fileName);
  }

  public isDelete(data: any) {
    if (data == true) return 'Inactive';
    else return 'Active';
  }

  checkAllCheckBox(event: any) {
    if (event.target.checked) {
      this.rowData.forEach((element:any) => {
        if (!this.selectedElements.some((el:any) => el.ProjectCostingTypeId === element.ProjectCostingTypeId)) {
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
    return this.selectedElements.some((el:any) => el.ProjectCostingTypeId === element.ProjectCostingTypeId);
  }

  public isNullOrEmpty = (str: string | any[]) => {
    return !str || 0 === str.length;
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
  isAllCheckBoxChecked() {
    return this.rowData.length > 0 && this.selectedElements.length === this.rowData.length;
  }

  public closemenu() {
    this.showMenu = false;
  }

  public sort(key: any) {
    this.key = key;
    this.reverse = !this.reverse;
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
    let response = this.projectCostingService.getProjectCostingTypes();
    response.subscribe((report: any) => {
      if(report.data.length){
        this.rowData = report.data;
        this.totalProjectCostingTypeRecords = report.data.length;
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

    this.projectCostingForm.patchValue({
      Name: APP_CONSTANTS.emptyString,
      Description: APP_CONSTANTS.emptyString,
    });
    this.submitted=false;
    this.projectCostingForm.markAsUntouched();
    this.mode = APP_CONSTANTS.create;

  }

  public onSubmitprojectCostingForm(): void {
    this.submitted = true;
    if (this.projectCostingForm.invalid) {
      return;
    }
    if (this.mode === APP_CONSTANTS.edit) {
      this.addmode = false;
      this.onUpdateprojectCostingTypeSet()
      this.mode = APP_CONSTANTS.create;
    }
    else {
      this.addmode = true;
      this.onCreateprojectCostingTypeSet()
      this.mode = APP_CONSTANTS.create;
    }
  }

  public onCreateprojectCostingTypeSet(): void {
    this.projectCostingService.addProjectCostingTypes(this.projectCostingForm.value)
      .subscribe((data) => {
        this.projectCostData = data;
        if(this.projectCostData.statusCode == 200) {
          this.toastr.success('Success!', 'Record Added Successfully!');
          this.reloadComponent();
        }
        else {
          this.toastr.error('Error', 'Project Costing Type Already Exits!');
        }
      });
  }
  public onEditRecord(recordToEdit: any): void {
    let response = this.projectCostingService.getProjectCostingTypesById(recordToEdit);
    response.subscribe((res: any) => {
      this.ProjectCostingTypeId = recordToEdit;
      this.projectCostingForm.patchValue(res.data);
    });
    this.mode = APP_CONSTANTS.edit;
    window.scrollTo(0, 0);
  }

  public onUpdateprojectCostingTypeSet(): void {

    this.projectCostingService.editProjectCostingTypes(this.ProjectCostingTypeId, this.projectCostingForm.value)
      .subscribe((data) => {

        this.projectCostData = data;
        // this.resetForm();
        if(this.projectCostData.statusCode == 200) {
          this.toastr.success('Success!', 'Record Updated Successfully!');
          this.reloadComponent();
        }
        else {
          this.toastr.error('error', 'Error in Update!');
        }
      });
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
      return object.ProjectCostingTypeId !== element.ProjectCostingTypeId;
    });
    this.selectedElements = filteredArray;
    console.log("this.selectedElements",this.selectedElements)
  }
  public onDeletePractices() {

    let idArray = [];

    if (this.selectedElements) {

       idArray = this.selectedElements.map((object: any) => {

        return object.ProjectCostingTypeId;

      });
    }
    if (this.selectedElements && this.selectedElements.length === 1) {
      let data = { "Ids": idArray }
      let reps = this.projectCostingService.deleteProjectCostingTypes(data);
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
  let reps = this.projectCostingService.deleteProjectCostingTypes(data);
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
