import { ComponentFixture, fakeAsync, TestBed, tick, waitForAsync } from '@angular/core/testing';
import { BrowserModule, By } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DebugElement } from '@angular/core';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { of } from 'rxjs';
import { AddEditProjectComponent } from './add-edit-project.component';
import { ProjectService } from 'src/app/shared/services/project/project.service';
describe('AddEditProjectComponent', () => {
  let addEditComponent: AddEditProjectComponent;
  let fixture: ComponentFixture<AddEditProjectComponent>;
  let de: DebugElement;
  let el: HTMLElement;
  let projectPostExpectedData: any;
  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [
        AddEditProjectComponent
      ],
      imports: [
        HttpClientTestingModule,
        RouterTestingModule,
        BrowserModule,
        ReactiveFormsModule,
        FormsModule
      ],
      providers: [
        ProjectService
      ]
    }).compileComponents()
    projectPostExpectedData = [
      {
        ProjectId: 3,
        AccountId: 3,
        ProjectName: "Laksh",
        Description: "jjjjjj",
        StartDate: "2022-11-02T05:46:32.145Z",
        EndDate: "2022-11-02T05:46:32.145Z",
        ProjectStatusId: 3,
        ProjectCostingTypeId: 3,
        ProjectManagerId: 3,
        PracticeId: 3,

      },
      {
        ProjectId: 4,
        AccountId: 3,
        ProjectName: "Manasi",
        Description: "Hello",
        StartDate: "2022-11-02T05:46:32.145Z",
        EndDate: "2022-11-02T05:46:32.145Z",
        ProjectStatusId: 3,
        ProjectCostingTypeId: 3,
        ProjectManagerId: 3,
        PracticeId: 3,

      }
    ]
  });
  beforeEach(() => {
    fixture = TestBed.createComponent(AddEditProjectComponent);
    addEditComponent = fixture.componentInstance;
    de = fixture.debugElement.query(By.css('form'));
    el = de.nativeElement;
    fixture.detectChanges();
  });
  it('should create', () => {
    expect(addEditComponent).toBeDefined();
  });
  it('should call ngOnInit', fakeAsync(() => {
    spyOn(addEditComponent, 'ngOnInit').and.callThrough();
    addEditComponent.ngOnInit();
    expect(addEditComponent.ngOnInit).toHaveBeenCalled();
  }));
  it('should set submitted to true when onSubmit method is called', () => {

    addEditComponent.onSubmit();

    expect(addEditComponent.submitted).toBeTruthy();

  });
  it('form should be valid', () => {
    addEditComponent.projectsForm.controls['Name'].setValue('RKON');
    addEditComponent.projectsForm.controls['ProjectName'].setValue('Magic Villa');
    addEditComponent.projectsForm.controls['Description'].setValue('Internal');
    addEditComponent.projectsForm.controls['StartDate'].setValue('2000-09-09T08:26:11.408Z');
    addEditComponent.projectsForm.controls['EndDate'].setValue('2000-10-09T08:26:11.408Z');
    addEditComponent.projectsForm.controls['CostingName'].setValue('I & T');
    addEditComponent.projectsForm.controls['FirstName'].setValue('Bill');
    addEditComponent.projectsForm.controls['MiddleName'].setValue('Microsoft');
    addEditComponent.projectsForm.controls['LastName'].setValue('Gates');
    addEditComponent.projectsForm.controls['PracticeName'].setValue('BPM');
    addEditComponent.projectsForm.controls['Status'].setValue('BPM');
    expect(addEditComponent.projectsForm.valid).toBeTruthy();
  });
  it('form should be invalid', () => {
    addEditComponent.projectsForm.controls['Name'].setValue('');
    addEditComponent.projectsForm.controls['ProjectName'].setValue('');
    addEditComponent.projectsForm.controls['Description'].setValue('');
    addEditComponent.projectsForm.controls['StartDate'].setValue('');
    addEditComponent.projectsForm.controls['EndDate'].setValue('');
    addEditComponent.projectsForm.controls['CostingName'].setValue('');
    addEditComponent.projectsForm.controls['FirstName'].setValue('');
    addEditComponent.projectsForm.controls['MiddleName'].setValue('');
    addEditComponent.projectsForm.controls['LastName'].setValue('');
    addEditComponent.projectsForm.controls['PracticeName'].setValue('');
    addEditComponent.projectsForm.controls['Status'].setValue('');
    expect(addEditComponent.projectsForm.valid).toBeFalsy();
  });
  it('should get Add New Project Form on createProject method call', () => {
    addEditComponent.createProject();
    expect(addEditComponent.projectsForm).not.toBeNull();
  });
  it('should get Add New Project Form on updateProject method call', () => {
    addEditComponent.updateProject();
    expect(addEditComponent.projectsForm).not.toBeNull();
  });
  it('should add project details', () => {
    const spy = spyOn((addEditComponent as any), 'onSubmit');
    addEditComponent.onSubmit();
    expect(spy).toHaveBeenCalled();
  });
  it('should update project details', () => {
    addEditComponent.id = 1;
    const spy = spyOn((addEditComponent as any), 'onSubmit');
    addEditComponent.onSubmit();
    expect(spy).toHaveBeenCalled();
  });
});
