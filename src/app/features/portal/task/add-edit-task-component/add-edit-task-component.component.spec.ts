import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddEditTaskComponentComponent } from './add-edit-task-component.component';

describe('AddEditTaskComponentComponent', () => {
  let component: AddEditTaskComponentComponent;
  let fixture: ComponentFixture<AddEditTaskComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddEditTaskComponentComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddEditTaskComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
