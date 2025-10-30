import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApproveTimeSheetComponent } from './approve-time-sheet.component';

describe('ApproveTimeSheetComponent', () => {
  let component: ApproveTimeSheetComponent;
  let fixture: ComponentFixture<ApproveTimeSheetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ApproveTimeSheetComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ApproveTimeSheetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
