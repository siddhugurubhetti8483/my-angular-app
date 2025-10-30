import { error } from '@angular/compiler/src/util';
import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { APP_CONSTANTS } from 'src/app/shared/constants';
import { CountryService } from 'src/app/shared/services/country/country.service';
import * as XLXS from 'xlsx';

@Component({
  selector: 'app-country',
  templateUrl: './country.component.html',
  styleUrls: ['./country.component.css']
})
export class CountryComponent implements OnInit {
  countryData: any;
  searchValue: any = [];
  id: number = 0;
  searchTextBox: boolean = false;
  recentSearchData: any = [];
  recentSearch: any = [];
  recentSearchIndex: any = 0;
  selectedRow: any;
  alert: boolean = false;
  public fileName = 'countryData.xlsx';
  public countryForm: any;
  countryClass: any = [];
  public countryName: string = "";
  public submitted: boolean = false;
  public countryHeadDetails: any = [];
  public countryArray: any = [];
  public countryObject: any;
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
  public deleteObject: any;
  public totalCountryRecords = 0;
  public activeAccount = 0;
  public inactiveAccount = 0;
  public deleteResponse: any;
  public deleteArray: any = [];
  public mode = APP_CONSTANTS.create;
  public key: string = 'rowData.name';
  public reverse: boolean = false;
  @Input() currentSelectedTab: any;
  message: any;
  toastrService: any;
  public selectedElements: any = [];

  constructor(public formBuilder: FormBuilder,
    public countryService: CountryService,
    private toastr: ToastrService,
    private route: ActivatedRoute,
    private router: Router) { }
  responseData: any;

  ngOnInit(): void {
    this.fetchPosts();
    this.initializeCountryForm()
    this.getCountryHeadDetails();
  }

  public getCountryHeadDetails(): void {
    this.countryService.getCountryDetails().subscribe((countryHeadData: any) => {
      this.countryHeadDetails = countryHeadData.data;
    })
  }

  public menu(data: any) {
    this.delid = data;
    this.showMenu = true;

  }
  public resetForm(): void {
    this.countryForm.patchValue({
      CountryId: APP_CONSTANTS.defaultNumber,
      CreatedBy: APP_CONSTANTS.defaultNumber,
      ModifiedBy: APP_CONSTANTS.defaultNumber,
      CountryName: APP_CONSTANTS.emptyString,
      Region: APP_CONSTANTS.defaultNumber,
    });
    this.countryForm.markAsUntouched();
    this.mode = APP_CONSTANTS.create;
  }

  public initializeCountryForm(): void {
    this.countryForm = this.formBuilder.group({
      CountryId: APP_CONSTANTS.defaultNumber,
      CreatedBy: APP_CONSTANTS.defaultNumber,
      ModifiedBy: APP_CONSTANTS.defaultNumber,
      CountryName: [APP_CONSTANTS.emptyString, [Validators.required, Validators.pattern(/^[a-zA-Z-&. ]*$/)]],
      Region: [APP_CONSTANTS.defaultNumber, Validators.required],

    });
  }

  public onSubmitCountryForm(): void {
    this.submitted = true;
    if (this.countryForm.invalid) {
      return;
    }

    this.submitted = true;
    let response = this.countryService.addCountries(this.countryForm.value)
      .subscribe({
        next: (res) => {
          this.responseData = res;
          if (this.responseData.statusCode == 200) {
            this.toastr.success('Success ! Country Added Sucessfully!');
            this.reloadComponent();
            window.scrollTo(0, 0);
            this.resetForm();
          } else if (this.responseData.statusCode == 404) {
            this.toastr.error('Error!', 'Country Already Exits!');
            window.scrollTo(0, 0);
            this.resetForm();
          }
        }
      })
  }

  reloadComponent() {
    this.router.routeReuseStrategy.shouldReuseRoute = () => false;
    this.router.onSameUrlNavigation = 'reload';
    this.router.navigate(['/master-data']);
  }
  public fetchPosts(): void {
    let response = this.countryService.getCountryDetails();
    response.subscribe((report: any) => {
      this.rowData = report.data;
      this.totalCountryRecords = report.data.length;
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
        if (!this.selectedElements.some((el: any) => el.CountryId === element.CountryId)) {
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
    return this.selectedElements.some((el: any) => el.CountryId === element.CountryId);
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

  public onEditRecord(recordToEdit: any): void {
    this.countryForm.patchValue(recordToEdit);
    this.mode = APP_CONSTANTS.edit;
    window.scrollTo(0, 0);
  }
  public closemenu() {
    this.showMenu = false;
  }
  public conDelete() {
    if (this.delid > 0) {
      this.conDeletestatus = true;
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
  public isDelete(data: any) {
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
    console.log("this.selectedElements", this.selectedElements)
    this.selectedRow = this.selectedElements.length;
  }

  checkAndRemoveElement(element: any): void {
    const filteredArray = this.selectedElements.filter((object: any) => {
      return object.CountryId !== element.CountryId;
    });
    this.selectedElements = filteredArray;
    console.log("this.selectedElements", this.selectedElements)
  }

  public onDeleteCountries() {
    let idArray = [];
    if (this.selectedElements) {
      idArray = this.selectedElements.map((object: any) => {
        return object.CountryId;
      });
    }
    if (this.selectedElements && this.selectedElements.length === 1) {
      let data = { "Ids": idArray }
      let reps = this.countryService.deleteCountries(data);
      this.toastr.success('Success!', 'Record deleted Successfully!');
      this.reloadComponent();
      reps.subscribe((report: any) => {
        if (report.statusCode == 200) {
          this.selectedElements.length = 0;
        }
      });
    } else {
      let data = { "Ids": idArray }
      let reps = this.countryService.deleteCountries(data);
      this.toastr.success('Success!', 'Record deleted Successfully!');
      this.reloadComponent();
      reps.subscribe((report: any) => {
        if (report.statusCode == 200) {
          this.selectedElements.length = 0;
        }
      });
    }
  }

  FilterCountryData() {
    if (this.countryName != "") {
      this.rowData = this.rowData.filter((res: any) => {
        return res.CountryName.toLocaleLowerCase().match(this.countryName.toLocaleLowerCase());

      });
    } else if (this.countryName == "") {
      this.ngOnInit();
    }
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

  public onUpdateCountryForm(): void {
    this.countryService.updateCountryById(this.countryForm.controls.CountryId.value, this.countryForm.value).subscribe((data) => {
      this.countryObject = data;
      if (this.countryObject.statusCode == 200) {
        this.toastr.success(this.countryObject.message);
        this.reloadComponent();
        this.resetForm();
      } else if (this.countryObject.statusCode == 409) {
        this.toastr.error(this.countryObject.message);
      } else if (this.countryObject.statusCode == 404) {
        this.toastr.error(this.countryObject.message);
      }
    },
      (error => {
        this.message = error.error.text;
        this.alert = true;
      }));
    this.mode = APP_CONSTANTS.create;
  }

  public GetCountryByName(): void {
    this.countryService.GetCountryByName(this.countryName).subscribe((data: any) => {
      if (data.isSuccess == true) {

        this.countryHeadDetails = data.data;
      }
      else { }
    })
  }
  onReset(): void {
    this.alert = false;
    this.submitted = false;
    this.resetForm();
  }

  suggestion(FilterValue: string){
    this.searchValue=[];
    if(FilterValue.length>1){
      this.searchTextBox=true;
      let searchData=FilterValue.toLowerCase();
      this.searchValue=this.rowData.filter((ele:any) => {
        return ele.CountryName.toLowerCase().match(searchData);
      });
      this.searchTextBox=true;
      let rSearchData=FilterValue.toLowerCase();
      this.recentSearchData=this.recentSearch.filter((ele:any) => {
        return ele.CountryName.toLowerCase().match(rSearchData);
      });
    }
  }
  selectSearch(value:any){
  this.searchText=value.CountryName;
  this.searchTextBox=false;
  this.recentSearch[this.recentSearchIndex]=value;
  this.recentSearchIndex=this.recentSearchIndex+1;
  }

  // reloadComponent() {
  //   this.router.routeReuseStrategy.shouldReuseRoute = () => false;
  //   this.router.onSameUrlNavigation = 'reload';
  //   this.router.navigate(['/master-data']);
  // }

  Space(event: any) {
    if (event.target.selectionStart === 0 && event.code === "Space") {
      event.preventDefault();
    }
  }
}
