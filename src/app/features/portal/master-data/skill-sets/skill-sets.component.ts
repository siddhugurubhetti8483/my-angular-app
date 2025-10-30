import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { APP_CONSTANTS } from 'src/app/shared/constants';
import { PracticesService } from 'src/app/shared/services/practices/practices.service';
import { SkillSetsService } from 'src/app/shared/services/skill-sets/skill-sets.service';
import { ToastrService } from 'ngx-toastr';
import * as XLXS from 'xlsx';
import { Router } from '@angular/router';

@Component({
  selector: 'app-skill-sets',
  templateUrl: './skill-sets.component.html',
  styleUrls: ['./skill-sets.component.css']
})
export class SkillSetsComponent implements OnInit {
  public fileName = 'skillsetsData.xlsx';
  public skillSetsForm: any;
  public totalRecords = 0;
  public practiceDetails: any = [];
  public submitted: boolean = false;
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
  public conDeletestatus: boolean = false;
  public mode = APP_CONSTANTS.create;
  public addmode: boolean = true;
  public key: string = 'rowData.name';
  public reverse: boolean = false;
  public key1: string = 'rowData.isDeleted';
  public skillSetData: any;
  public message: any;
  public Skill_Id: number = 0;
  public selectedElements: any = [];
  selectedRow:any;
  searchValue:any=[];
  searchTextBox:boolean=false;
  recentSearch:any=[];
  recentSearchData:any=[];
  recentSearchIndex:any=0;
  @Input() currentSelectedTab: any;

  constructor(
    public formBuilder: FormBuilder,
    public skillSetService: SkillSetsService,
    private practiceService: PracticesService,
    private toastr: ToastrService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.initializeSkillSetForm();
    this.fetchPosts();
    this.getPracticeDetails();
  }

  public initializeSkillSetForm(): void {
    this.skillSetsForm = this.formBuilder.group({
      SkillName: [APP_CONSTANTS.emptyString, [Validators.required, Validators.pattern(/^[a-zA-Z-&. ]*$/)]],
      PracticeId: [APP_CONSTANTS.defaultNumber, Validators.required],
      Description: [APP_CONSTANTS.emptyString]
    });
  }

  public getPracticeDetails(): void {
    this.practiceService.getPracticesDetails().subscribe((practiceData: any) => {
      this.practiceDetails = practiceData;
    })
  }
  suggestion(FilterValue: string){
    this.searchValue=[];
    if(FilterValue.length>1){
      this.searchTextBox=true;
      let searchData=FilterValue.toLowerCase();
      this.searchValue=this.rowData.filter((ele:any) => {
        return ele.SkillName.toLowerCase().match(searchData);
      });
      this.searchTextBox=true;
      let rSearchData=FilterValue.toLowerCase();
      this.recentSearchData=this.recentSearch.filter((ele:any) => {
        return ele.SkillName.toLowerCase().match(rSearchData);
      });
    }
    }

    selectSearch(value:any){
    this.searchText=value.SkillName;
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

  public isDelete(data: any) {
    if (data == true) return 'Inactive';
    else return 'Active';
  }

  checkAllCheckBox(event: any) {
    if (event.target.checked) {
      this.rowData.forEach((element:any) => {
        if (!this.selectedElements.some((el:any) => el.Skill_Id === element.Skill_Id)) {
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
    return this.selectedElements.some((el:any) => el.Skill_Id === element.Skill_Id);
  }

  public isNullOrEmpty = (str: string | any[]) => {
    return !str || 0 === str.length;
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
    let response = this.skillSetService.getSkillSets();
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
    this.skillSetsForm.patchValue({
      SkillName: APP_CONSTANTS.emptyString,
      PracticeId: APP_CONSTANTS.defaultNumber,
      Description: APP_CONSTANTS.emptyString,
    });
    this.skillSetsForm.markAsUntouched();
    this.mode = APP_CONSTANTS.create;
  }

  public onSubmitSkillSetForm(): void {
    this.submitted = true;
    if (this.skillSetsForm.invalid) {
      return;
    }

    if (this.mode === APP_CONSTANTS.edit) {
      this.addmode = false;
      this.onUpdateSkillSet()
      this.mode = APP_CONSTANTS.create;
    }
    else {
      this.addmode = true;
      this.onCreateSkillSet()
      this.mode = APP_CONSTANTS.create;
    }
  }

  public onCreateSkillSet(): void {
    this.skillSetService.addSkillSet(this.skillSetsForm.value)
      .subscribe((data) => {
        this.skillSetData = data;
        this.addmode=true;
        if(this.skillSetData.statusCode == 200) {
          this.toastr.success('Success!', 'Record Added Successfully!');
          this.reloadComponent();
        }
        else {
          this.toastr.error('Error', 'Skill Name Already Exits!');
        }
      });
  }
  public onEditRecord(recordToEdit: any): void {
    let response = this.skillSetService.getSkillSetById(recordToEdit);
    response.subscribe((res: any) => {
      this.addmode=true;
      this.Skill_Id = recordToEdit;
      this.skillSetsForm.patchValue(res.data);
    });
    this.mode = APP_CONSTANTS.edit;
    window.scrollTo(0, 0);
  }

  public onUpdateSkillSet(): void {
    this.skillSetService.editSkillSet(this.Skill_Id, this.skillSetsForm.value)
      .subscribe((data) => {
        this.skillSetData = data;
        if(this.skillSetData.statusCode == 200) {
          this.toastr.success('Success!', 'Record Updated Successfully!');
          this.reloadComponent();
        }
        else {
          this.toastr.error('Error', 'Error in Update!');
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
      return object.Skill_Id !== element.Skill_Id;
    });
    this.selectedElements = filteredArray;
    console.log("this.selectedElements",this.selectedElements)
  }


  public onDeletePractices() {
    let idArray = [];
    if (this.selectedElements) {
      idArray = this.selectedElements.map((object: any) => {
        return object.Skill_Id;
      });
    }
    if (this.selectedElements && this.selectedElements.length === 1) {
      let data = { "Ids": idArray }
      let reps = this.skillSetService.deleteSkillSet(data);
      reps.subscribe((report: any) => {
        if (report.statusCode == 200) {
          this.toastr.success('Success!', 'Record Deleted Successfully!');
          this.selectedElements.length = 0;
          this.reloadComponent();
        }
        else{
          this.toastr.error('Error!', 'Error in Delete!');
        }
      });
    } else {
      let data = { "Ids": idArray }
      let reps = this.skillSetService.deleteSkillSet(data);
      reps.subscribe((report: any) => {
        if (report.statusCode == 200) {
          this.toastr.success('Success!', 'Record Deleted Successfully!');
          this.selectedElements.length = 0;
          this.reloadComponent();
        }
        else{
          this.toastr.error('Error!', 'Error in Delete!');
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
