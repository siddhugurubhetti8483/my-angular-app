import { HttpClientModule } from '@angular/common/http';
import { NgModule, RendererFactory2 } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { Ng2SearchPipeModule } from 'ng2-search-filter';
import { NgxPaginationModule } from 'ngx-pagination';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ForgotPasswordComponent } from './features/auth/forgot-password/forgot-password.component';
import { LoginComponent } from './features/auth/login/login.component';
import { AddEditComponentComponent } from './features/portal/account/add-edit-component/add-edit-component.component';
import { ListAccountsComponent } from './features/portal/account/list-accounts/list-accounts.component';
import { DashboardComponent } from './features/portal/dashboard/dashboard.component';
import { AddEditProjectComponent } from './features/portal/project/add-edit-project/add-edit-project.component';
import { FooterComponent } from './footer/footer.component';
import { HeaderComponent } from './header/header.component';
import { UnauthorizedComponent } from './features/auth/login/unauthorized/unauthorized.component';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { AuthInterceptor } from './auth.interceptor';
import { AuthModule, LogLevel } from 'angular-auth-oidc-client';
import { RouterModule } from '@angular/router';
import { ListProjectComponent } from './features/portal/project/list-project/list-project.component';
import { AddEditEmployeeComponent } from './features/portal/employee/add-edit-employee/add-edit-employee.component';
import { ListEmployeesComponent } from './features/portal/employee/list-employees/list-employees.component';
import { AllocateProjectComponent } from './features/portal/employee-allocation/allocate-project/allocate-project.component';
import { ListEmployeeAllocationComponent } from './features/portal/employee-allocation/list-employee-allocation/list-employee-allocation.component';
import { OrderModule } from 'ngx-order-pipe';
import { MasterDataComponent } from './features/portal/master-data/master-data.component';
import { MasterDataDetailsComponent } from './features/portal/master-data/master-data-details/master-data-details.component';
import { AccountsComponent } from './features/portal/master-data/accounts/accounts.component';
import { CountryComponent } from './features/portal/master-data/country/country.component';
import { EmployeeAllocationsComponent } from './features/portal/master-data/employee-allocations/employee-allocations.component';
import { EmployeesComponent } from './features/portal/master-data/employees/employees.component';
import { EmployeeTypeComponent } from './features/portal/master-data/employee-type/employee-type.component';
import { LocationsComponent } from './features/portal/master-data/locations/locations.component';
import { PracticesComponent } from './features/portal/master-data/practices/practices.component';
import { ProjectCostingTypesComponent } from './features/portal/master-data/project-costing-types/project-costing-types.component';
import { ProjectsComponent } from './features/portal/master-data/projects/projects.component';
import { ProjectStatusComponent } from './features/portal/master-data/project-status/project-status.component';
import { SkillSetsComponent } from './features/portal/master-data/skill-sets/skill-sets.component';
import { SubPracticesComponent } from './features/portal/master-data/sub-practices/sub-practices.component';
import { ToastrModule } from 'ngx-toastr';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { CommonModule } from '@angular/common';
import { NumbersOnlyDirective } from './shared/directives/number-only.directive';
import { CharactorOnlyDirective } from './shared/directives/charactor-only.directive';
import { ProjectAllocationComponent } from './features/portal/project/project-allocation/project-allocation.component';
import { EmployeeAllocationForProjectComponent } from './features/portal/employee-allocation/employee-allocation-for-project/employee-allocation-for-project.component';
import { CreateTimeSheetComponent } from './features/portal/timesheet/create-time-sheet/create-time-sheet.component';
import { ListTimeSheetComponent } from './features/portal/timesheet/list-time-sheet/list-time-sheet.component';
import { ApproveTimeSheetComponent } from './features/portal/timesheet/approve-time-sheet/approve-time-sheet.component';
import { TimesheetViewComponent } from './features/portal/timesheet/timesheet-view/timesheet-view.component';
import { TimesheetDayViewComponent } from './features/portal/timesheet/timesheet-day-view/timesheet-day-view.component';
import { TaskCreateComponent } from './features/portal/timesheet/task-create/task-create.component';
import { BsModalService } from 'ngx-bootstrap/modal';
import { TimesheetMonthViewComponent } from './features/portal/timesheet/timesheet-month-view/timesheet-month-view.component';
import { TimeSheetStatusComponent } from './features/portal/timesheet/time-sheet-status/time-sheet-status.component';
import { AddEditTaskComponentComponent } from './features/portal/task/add-edit-task-component/add-edit-task-component.component';
import { TaskListComponentComponent } from './features/portal/task/task-list-component/task-list-component.component';
import { PwdChangeComponent } from 'src/app/features/auth/pwd-change/pwd-change.component';
import { MyLoaderComponent } from './my-loader/my-loader.component';
import { LoaderService } from './loader.service';
import { LoaderInterceptor } from './interceptors/loader-interceptor.service';
import { RemoveSpaceDirective } from './remove-space.directive';
import { AlphabetsOnlyDirective } from './alphabets-only.directive';
import { DecimalInputDirective } from './app-format-decimal.directive';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    DashboardComponent,
    ForgotPasswordComponent,
    HeaderComponent,
    FooterComponent,
    AddEditComponentComponent,
    ListAccountsComponent,
    UnauthorizedComponent,
    ListProjectComponent,
    AddEditProjectComponent,
    AddEditEmployeeComponent,
    ListEmployeesComponent,
    AllocateProjectComponent,
    ListEmployeeAllocationComponent,
    MasterDataComponent,
    MasterDataDetailsComponent,
    AccountsComponent,
    CountryComponent,
    EmployeeAllocationsComponent,
    EmployeesComponent,
    EmployeeTypeComponent,
    LocationsComponent,
    PracticesComponent,
    ProjectCostingTypesComponent,
    ProjectsComponent,
    ProjectStatusComponent,
    SkillSetsComponent,
    SubPracticesComponent,
    NumbersOnlyDirective,
    CharactorOnlyDirective,
    ProjectAllocationComponent,
    EmployeeAllocationForProjectComponent,
    CreateTimeSheetComponent,
    ListTimeSheetComponent,
    ApproveTimeSheetComponent,
    TimesheetViewComponent,
    TimesheetDayViewComponent,
    TaskCreateComponent,
    TimesheetMonthViewComponent,
    TimeSheetStatusComponent,
    AddEditTaskComponentComponent,
    TaskListComponentComponent,
    PwdChangeComponent,
    MyLoaderComponent,
    RemoveSpaceDirective,
    AlphabetsOnlyDirective,
    DecimalInputDirective,
  ],
  imports: [
    CommonModule,
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule,
    ReactiveFormsModule,
    NgxPaginationModule,
    Ng2SearchPipeModule,
    OrderModule,
    BrowserAnimationsModule,
    ToastrModule.forRoot(),
    RouterModule.forRoot(
      [
        { path: '', redirectTo: 'login', pathMatch: 'full' },
        { path: 'login', component: LoginComponent },
        { path: 'unauthorized', component: UnauthorizedComponent },
      ],
      { relativeLinkResolution: 'legacy' }
    ),
    AuthModule.forRoot({
      config: {
        authority:
          'https://login.microsoftonline.com/ff00942c-81e2-4530-b90f-4e7d35c20644/v2.0',
        authWellknownEndpointUrl:
          'https://login.microsoftonline.com/ff00942c-81e2-4530-b90f-4e7d35c20644/v2.0',
        redirectUrl: window.location.origin,

        clientId: 'd994fb0d-5f75-4910-81ae-8e11a1259f88',

        scope:
          'openid profile offline_access email api://4f0682a2-7073-430d-8c40-3bcc91dbf333/readaccess',
        responseType: 'code',
        silentRenew: true,
        useRefreshToken: true,
        ignoreNonceAfterRefresh: true,
        maxIdTokenIatOffsetAllowedInSeconds: 600,
        issValidationOff: false,
        autoUserInfo: false,
        logLevel: LogLevel.Debug,
        customParamsAuthRequest: {
          prompt: 'consent',
        },
      },
    }),
  ],

  providers: [
    BsModalService,
    AddEditTaskComponentComponent,
    // {
    //   provide: HTTP_INTERCEPTORS,
    //   useClass: AuthInterceptor,
    //   multi: true,
    // }, LoaderService,
    // { provide: HTTP_INTERCEPTORS, useClass: LoaderInterceptor, multi: true }
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
