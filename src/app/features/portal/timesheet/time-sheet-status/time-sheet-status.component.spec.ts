import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TimeSheetStatusComponent } from './time-sheet-status.component';

describe('TimeSheetStatusComponent', () => {
  let component: TimeSheetStatusComponent;
  let fixture: ComponentFixture<TimeSheetStatusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TimeSheetStatusComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TimeSheetStatusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
