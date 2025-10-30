import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MasterDataDetailsComponent } from './master-data-details.component';

describe('MasterDataDetailsComponent', () => {
  let component: MasterDataDetailsComponent;
  let fixture: ComponentFixture<MasterDataDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MasterDataDetailsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MasterDataDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
