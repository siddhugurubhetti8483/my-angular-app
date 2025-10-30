import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ProjectAllocationService } from 'src/app/shared/services/project-allocation/project-allocation.service';
import { AbstractControl, FormControl, FormGroup, Validators, } from '@angular/forms';

@Component({
  selector: 'app-project-allocation',
  templateUrl: './project-allocation.component.html',
  styleUrls: ['./project-allocation.component.css']
})
export class ProjectAllocationComponent implements OnInit {

  TotalProjects = 0;
  ActiveProjects = 0;
  InActiveProjects = 0;
  rowData: any = [];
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
  searchValue:any=[];
  searchTextBox:boolean=false;
  recentSearch:any=[];
  recentSearchData:any=[];
  recentSearchIndex:any=0;
  public selectedElements: any = [];
  constructor(private ProjectAllocationComponent: ProjectAllocationService, private toastr: ToastrService, private router: Router) { }

  ngOnInit(): void {
    this.fetchPosts();
  }

  fetchPosts(): void {
    let resp = this.ProjectAllocationComponent.getProjectAllocation();
    resp.subscribe((report: any) => {
      this.rowData = report.data;
    });
  }

  sortOrder: string = 'asc';
  sortById() {
    this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc';    
    this.rowData.sort((a:any, b:any) => {
    if (this.sortOrder === 'asc') {
    return a.ProjectId - b.ProjectId; // Sorting in ascending order
    } else {
    return b.ProjectId - a.ProjectId; // Sorting in descending order
    }
    });
    }

    suggestion(FilterValue: string){
      this.searchValue=[];
      if(FilterValue.length>1){
        this.searchTextBox=true;
        let searchData=FilterValue.toLowerCase();
        this.searchValue=this.rowData.filter((ele:any) => {
          return ele.AccountName.toLowerCase().match(searchData);
        });
        this.searchTextBox=true;
        let rSearchData=FilterValue.toLowerCase();
        this.recentSearchData=this.recentSearch.filter((ele:any) => {
          return ele.AccountName.toLowerCase().match(rSearchData);
        });
      }
    }
    selectSearch(value:any){
    this.searchText=value.AccountName;
    this.searchTextBox=false;
    this.recentSearch[this.recentSearchIndex]=value;
    this.recentSearchIndex=this.recentSearchIndex+1;
    }

  onTableDataChange(event: any) {
    this.page = event;
    this.fetchPosts();
  }

  sort(key: string) {
  }

  addToSelectedElements(data: any, status: boolean) {
  }

  public allocateProject(e: number) {
    this.router.navigate(['/app-employee-allocation-for-project'],
      { state: { data: { projectId: e } } });
  }
}
