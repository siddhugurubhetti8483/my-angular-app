import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListTimeSheetComponent } from './list-time-sheet.component';

describe('ListTimeSheetComponent', () => {
  let component: ListTimeSheetComponent;
  let fixture: ComponentFixture<ListTimeSheetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListTimeSheetComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ListTimeSheetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
