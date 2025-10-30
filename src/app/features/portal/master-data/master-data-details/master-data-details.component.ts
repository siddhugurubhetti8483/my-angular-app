import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-master-data-details',
  templateUrl: './master-data-details.component.html',
  styleUrls: ['./master-data-details.component.css'],
})
export class MasterDataDetailsComponent implements OnInit {
  @Input() currentSelectedTab: any;
  constructor() {}

  ngOnInit(): void {
    console.log(this.currentSelectedTab);
  }
}
