import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-master-data',
  templateUrl: './master-data.component.html',
  styleUrls: ['./master-data.component.css'],
})
export class MasterDataComponent implements OnInit {
  public currentSelectedTab = 'Practice';
  constructor() {}

  ngOnInit(): void {}

  public currentTab(selectedTab: any): void {
    this.currentSelectedTab = selectedTab;
  }
}
