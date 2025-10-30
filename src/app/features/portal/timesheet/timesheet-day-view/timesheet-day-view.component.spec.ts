import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TimesheetDayViewComponent } from './timesheet-day-view.component';

describe('TimesheetDayViewComponent', () => {
  let component: TimesheetDayViewComponent;
  let fixture: ComponentFixture<TimesheetDayViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TimesheetDayViewComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TimesheetDayViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
