import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployeeAllocationsComponent } from './employee-allocations.component';

describe('EmployeeAllocationsComponent', () => {
  let component: EmployeeAllocationsComponent;
  let fixture: ComponentFixture<EmployeeAllocationsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EmployeeAllocationsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EmployeeAllocationsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
