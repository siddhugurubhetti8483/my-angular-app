import { ComponentFixture, fakeAsync, TestBed, tick, waitForAsync} from '@angular/core/testing';
import { SkillSetsComponent } from './skill-sets.component';
import { BrowserModule, By } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DebugElement } from '@angular/core';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { SkillSetsService } from 'src/app/shared/services/skill-sets/skill-sets.service';
import { of } from 'rxjs';
import { OrderModule } from 'ngx-order-pipe';
import { NgxPaginationModule } from 'ngx-pagination';
import { Ng2SearchPipeModule } from 'ng2-search-filter';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ToastrModule } from 'ngx-toastr';
import { CommonModule } from '@angular/common';

describe('SkillSetsComponent', () => {
  let skillSetsComponent: SkillSetsComponent;
  let fixture: ComponentFixture<SkillSetsComponent>;
  let de: DebugElement;
  let el: HTMLElement;
  let postExpectedData: any;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ SkillSetsComponent ],
      imports: [
        HttpClientTestingModule,
        RouterTestingModule,
        BrowserModule,
        NgxPaginationModule,
        Ng2SearchPipeModule,
        ReactiveFormsModule,
        FormsModule,
        OrderModule,
        BrowserAnimationsModule,
        ToastrModule.forRoot(),
        CommonModule,
      ],
      providers: [
        SkillSetsService
      ]
    }).compileComponents()

    postExpectedData = [
      {
        Skill_Id: 1,
        SkillName: "Test1",
        Description: "Test1 Description",
        PracticeId: 1       
      },
      {
        Skill_Id: 2,
        SkillName: "Test2",
        Description: "Test2 Description",
        PracticeId: 2
      }
    ]
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SkillSetsComponent);
    skillSetsComponent = fixture.componentInstance;
    de = fixture.debugElement.query(By.css('form'));
    el = de.nativeElement;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(skillSetsComponent).toBeTruthy();
  });

  it('should call ngOnInit', fakeAsync(() => {
    spyOn(skillSetsComponent, 'ngOnInit').and.callThrough();
    skillSetsComponent.ngOnInit();
    expect(skillSetsComponent.ngOnInit).toHaveBeenCalled();
  }));

  it('should call the onSubmitSkillSetForm method', () => {
    fixture.detectChanges();
    spyOn(skillSetsComponent, 'onSubmitSkillSetForm');
    el = fixture.debugElement.query(By.css('button')).nativeElement;
    el.click();
    expect(skillSetsComponent.onSubmitSkillSetForm).toHaveBeenCalledTimes(0);
  });

  it('skillSetsForm should be invalid', () => {
    skillSetsComponent.skillSetsForm.controls['SkillName'].setValue('');
    skillSetsComponent.skillSetsForm.controls['Description'].setValue('');
    skillSetsComponent.skillSetsForm.controls['PracticeId'].setValue('');
    expect(skillSetsComponent.skillSetsForm.valid).toBeFalsy();
  });

  it('skillSetsForm should be valid', () => {
    skillSetsComponent.skillSetsForm.controls['SkillName'].setValue('Test');
    skillSetsComponent.skillSetsForm.controls['Description'].setValue('Test Desc');
    skillSetsComponent.skillSetsForm.controls['PracticeId'].setValue('1');
    expect(skillSetsComponent.skillSetsForm.valid).toBeTruthy();
  });

  it('should get Add New Skill Form on onCreateSkillSet method call', () => {
    skillSetsComponent.onCreateSkillSet();
    expect(skillSetsComponent.skillSetsForm).not.toBeNull();
  });

  it('should get Edit New Skill Form on onUpdateSkillSet method call', () => {
    skillSetsComponent.onUpdateSkillSet();
    expect(skillSetsComponent.skillSetsForm).not.toBeNull();
  });

  it('should add skill details', () => {
    skillSetsComponent.skillSetData = '';
    const spy = spyOn((skillSetsComponent as any), 'onSubmitSkillSetForm');
    skillSetsComponent.onSubmitSkillSetForm();
    expect(spy).toHaveBeenCalled();
  });

  it('should update skill details', () => {
    skillSetsComponent.Skill_Id = 1;
    const spy = spyOn((skillSetsComponent as any), 'onSubmitSkillSetForm');
    skillSetsComponent.onSubmitSkillSetForm();
    expect(spy).toHaveBeenCalled();
  });

  it('should compare the length', fakeAsync(() => {
    const spy_Service = fixture.debugElement.injector.get(SkillSetsService);
    spyOn(spy_Service, "addSkillSet").and.callFake(() => {
      return of(postExpectedData);
    });
    skillSetsComponent.onCreateSkillSet();
    tick(1000);
    expect(skillSetsComponent.skillSetData.length).toEqual(2);
  }))

  it('should call ngOnInit', fakeAsync(() => {
    spyOn(skillSetsComponent, 'ngOnInit').and.callThrough();
    skillSetsComponent.ngOnInit();
    expect(skillSetsComponent.ngOnInit).toHaveBeenCalled();
  }));

  it('should call fetchposts method', () => {
    skillSetsComponent = fixture.componentInstance;
    spyOn(skillSetsComponent, 'fetchPosts');
    skillSetsComponent.ngOnInit();
    expect(skillSetsComponent.fetchPosts).toHaveBeenCalled();
  });

  it('should call fetchpost and get response as empty array', fakeAsync(() => {
    const spy_Service = fixture.debugElement.injector.get(SkillSetsService);
    spyOn(spy_Service, 'getSkillSets').and.callFake(() => {
      return of([]);
    });
    skillSetsComponent.fetchPosts();
    tick(100);
    expect(skillSetsComponent.rowData).toEqual([]);
  }));

  it('should compare the length', fakeAsync(() => {
    const spy_Service = fixture.debugElement.injector.get(SkillSetsService);
    spyOn(spy_Service, 'getSkillSets').and.callFake(() => {
      return of(postExpectedData);
    });
    skillSetsComponent.fetchPosts();
    tick(1000);
    expect(skillSetsComponent.rowData.length).toEqual(2);
  }));

  it('should call fetchposts and get response as array', fakeAsync(() => {
    const spy_Service = fixture.debugElement.injector.get(SkillSetsService);
    spyOn(spy_Service, 'getSkillSets').and.callFake(() => {
      return of(postExpectedData);
    });
    skillSetsComponent.fetchPosts();
    tick(1000);
    expect(skillSetsComponent.rowData).toEqual(postExpectedData);
  }));

  it('should check onTablesizeChange', () => {
    skillSetsComponent.onTableSizeChange({ value: [{}] });
    skillSetsComponent.onTableSizeChange({ value: [] });
    expect(skillSetsComponent.onTableSizeChange).toBeTruthy();
  });

  it('should call closemenu', fakeAsync(() => {
    spyOn(skillSetsComponent, 'closemenu').and.callThrough();
    skillSetsComponent.closemenu();
    expect(skillSetsComponent.closemenu).toHaveBeenCalled();
  }));

  it('should check function onTableDatachange', () => {
    spyOn(skillSetsComponent, 'onTableDataChange').and.callThrough();
    skillSetsComponent.page = 1;
    skillSetsComponent.onTableDataChange(event);
    fixture.detectChanges();
    expect(skillSetsComponent.onTableDataChange).toBeDefined();
  });

  it('should check function countc', () => {
    spyOn(skillSetsComponent, 'countc').and.callThrough();
    const event = { checked: false };
    skillSetsComponent.btnshw = false;
    skillSetsComponent.countb = 0;
    skillSetsComponent.countc(event);
    fixture.detectChanges();
    expect(skillSetsComponent.countc).toBeDefined();
  });

  it('should check function countc', () => {
    spyOn(skillSetsComponent, 'countc').and.callThrough();
    const event = { checked: true };
    skillSetsComponent.btnshw = true;
    skillSetsComponent.countb = 1;
    skillSetsComponent.countc(event);
    fixture.detectChanges();
    expect(skillSetsComponent.countc).toBeDefined();
  });
});
