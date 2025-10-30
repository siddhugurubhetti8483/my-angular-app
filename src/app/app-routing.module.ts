import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login/login.component';
import { ForgotPasswordComponent } from './features/auth/forgot-password/forgot-password.component';
import { DashboardComponent } from './features/portal/dashboard/dashboard.component';
import { AddEditComponentComponent } from './features/portal/account/add-edit-component/add-edit-component.component';
import { ListAccountsComponent } from './features/portal/account/list-accounts/list-accounts.component';
import { ListProjectComponent } from './features/portal/project/list-project/list-project.component';
import { AddEditProjectComponent } from './features/portal/project/add-edit-project/add-edit-project.component';
import { ListEmployeesComponent } from './features/portal/employee/list-employees/list-employees.component';
import { AllocateProjectComponent } from './features/portal/employee-allocation/allocate-project/allocate-project.component';
import { ListEmployeeAllocationComponent } from './features/portal/employee-allocation/list-employee-allocation/list-employee-allocation.component';
import { AddEditEmployeeComponent } from './features/portal/employee/add-edit-employee/add-edit-employee.component';
import { MasterDataComponent } from './features/portal/master-data/master-data.component';
import { JwtModule } from '@auth0/angular-jwt';
import { AuthGuard } from './guards/auth.guard';
import { ProjectAllocationComponent } from './features/portal/project/project-allocation/project-allocation.component';
import { EmployeeAllocationForProjectComponent } from './features/portal/employee-allocation/employee-allocation-for-project/employee-allocation-for-project.component';
import { ApproveTimeSheetComponent } from './features/portal/timesheet/approve-time-sheet/approve-time-sheet.component';
import { CreateTimeSheetComponent } from './features/portal/timesheet/create-time-sheet/create-time-sheet.component';
import { ListTimeSheetComponent } from './features/portal/timesheet/list-time-sheet/list-time-sheet.component';
import { TimesheetViewComponent } from './features/portal/timesheet/timesheet-view/timesheet-view.component';
import { TimesheetDayViewComponent } from './features/portal/timesheet/timesheet-day-view/timesheet-day-view.component';
import { TimesheetMonthViewComponent } from './features/portal/timesheet/timesheet-month-view/timesheet-month-view.component';
import { TimeSheetStatusComponent } from './features/portal/timesheet/time-sheet-status/time-sheet-status.component';
import { AddEditTaskComponentComponent } from './features/portal/task/add-edit-task-component/add-edit-task-component.component';
import { TaskListComponentComponent } from './features/portal/task/task-list-component/task-list-component.component';
import { PwdChangeComponent } from './features/auth/pwd-change/pwd-change.component';
import { RoleGuard } from './guards/role.guard';

export function tokenGetter() {
  return localStorage.getItem('localstoragetoken');
  console.log('token', localStorage.getItem('localstoragetoken'));
}
const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    component: LoginComponent,
  },
  {
    path: 'forgot-password',
    component: ForgotPasswordComponent,
    // canActivate: [AuthGuard, RoleGuard],
    // data: {
    //   role: ['CxO', 'Practice Head', 'Account Head', 'Employee', 'PMO', 'RMG', 'Project Manager']
    // }
  },
  {
    path: 'pwd-change',
    component: PwdChangeComponent,
    // canActivate: [AuthGuard, RoleGuard],
    // data: {
    //   role: ['CxO', 'Practice Head', 'Account Head', 'Employee', 'PMO', 'RMG', 'Project Manager']
    // }
  },
  {
    path: 'dashboard',
    component: DashboardComponent,
    // canActivate: [AuthGuard, RoleGuard],
    // data: {
    //   role: ['CxO', 'Practice Head', 'Account Head', 'Employee', 'PMO', 'RMG', 'Project Manager']
    // }
  },
  {
    path: 'add-edit-account',
    component: AddEditComponentComponent,
    // canActivate: [AuthGuard, RoleGuard],
    // data: {
    //   role: ['CxO', 'Practice Head', 'Account Head', 'PMO', 'RMG']
    // }
  },
  {
    path: 'add-edit-project',
    component: AddEditProjectComponent,
    // canActivate: [AuthGuard, RoleGuard],
    // data: {
    //   role: ['CxO', 'Practice Head', 'Account Head', 'PMO', 'RMG', 'Project Manager']
    // }
  },
  {
    path: 'add-edit-project/:id',
    component: AddEditProjectComponent,
    // canActivate: [AuthGuard, RoleGuard],
    // data: {
    //   role: ['CxO', 'Practice Head', 'Account Head', 'PMO', 'RMG', 'Project Manager']
    // }
  },
  {
    path: 'add-edit-account/:id',
    component: AddEditComponentComponent,
    // canActivate: [AuthGuard, RoleGuard],
    // data: {
    //   role: ['CxO', 'Practice Head', 'Account Head', 'PMO', 'RMG']
    // }
  },
  {
    path: 'list-accounts',
    component: ListAccountsComponent,
    // canActivate: [AuthGuard, RoleGuard],
    // data: {
    //   role: ['CxO', 'Practice Head', 'Account Head', 'PMO', 'RMG']
    // }
  },
  {
    path: 'list-projects',
    component: ListProjectComponent,
    // canActivate: [AuthGuard, RoleGuard],
    // data: {
    //   role: ['CxO', 'Practice Head', 'Account Head', 'PMO', 'RMG', 'Project Manager']
    // }
  },
  {
    path: 'list-employee',
    component: ListEmployeesComponent,
    // canActivate: [AuthGuard, RoleGuard],
    // data: {
    //   role: ['CxO', 'Practice Head', 'Account Head', 'Employee', 'PMO', 'RMG', 'Project Manager']
    // }
  },
  {
    path: 'allocate-project',
    component: AllocateProjectComponent,
    // canActivate: [AuthGuard, RoleGuard],
    // data: {
    //   role: ['CxO', 'Practice Head', 'Account Head', 'PMO', 'RMG', 'Project Manager']
    // }
  },
  {
    path: 'list-employee-allocation',
    component: ListEmployeeAllocationComponent,
    // canActivate: [AuthGuard, RoleGuard],
    // data: {
    //   role: ['CxO', 'Practice Head', 'Account Head', 'Employee', 'PMO', 'RMG', 'Project Manager']
    // }
  },
  {
    path: 'add-edit-employee',
    component: AddEditEmployeeComponent,
    // canActivate: [AuthGuard, RoleGuard],
    // data: {
    //   role: ['CxO', 'Practice Head', 'Account Head', 'Employee', 'PMO', 'RMG', 'Project Manager']
    // }
  },
  {
    path: 'add-edit-employee/:id',
    component: AddEditEmployeeComponent,
    // canActivate: [AuthGuard, RoleGuard],
    // data: {
    //   role: ['CxO', 'Practice Head', 'Account Head', 'Employee', 'PMO', 'RMG', 'Project Manager']
    // }
  },
  {
    path: 'list-employee',
    component: ListEmployeesComponent,
    // canActivate: [AuthGuard, RoleGuard],
    // data: {
    //   role: ['CxO', 'Practice Head', 'Account Head', 'Employee', 'PMO', 'RMG', 'Project Manager']
    // }
  },
  {
    path: 'master-data',
    component: MasterDataComponent,
    // canActivate: [AuthGuard, RoleGuard],
    // data: {
    //   role: ['CxO', 'Practice Head', 'Account Head']
    // }
  },
  {
    path: 'allocate-project',
    component: AllocateProjectComponent,
    // canActivate: [AuthGuard, RoleGuard],
    // data: {
    //   role: ['CxO', 'Practice Head', 'Account Head', 'PMO', 'RMG', 'Project Manager']
    // }
  },
  {
    path: 'app-project-allocation',
    component: ProjectAllocationComponent,
    // canActivate: [AuthGuard, RoleGuard],
    // data: {
    //   role: ['CxO', 'Practice Head', 'Account Head', 'PMO', 'RMG', 'Project Manager']
    // }
  },
  {
    path: 'app-employee-allocation-for-project',
    component: EmployeeAllocationForProjectComponent,
    // canActivate: [AuthGuard, RoleGuard],
    // data: {
    //   role: ['CxO', 'Practice Head', 'Account Head', 'PMO', 'RMG', 'Project Manager']
    // }
  },
  {
    path: 'app-approve-time-sheet',
    component: ApproveTimeSheetComponent,
    // canActivate: [AuthGuard, RoleGuard],
    // data: {
    //   role: ['CxO', 'Practice Head', 'Account Head', 'PMO', 'RMG', 'Project Manager']
    // }
  },
  {
    path: 'app-create-time-sheet',
    component: CreateTimeSheetComponent,
    // canActivate: [AuthGuard, RoleGuard],
    // data: {
    //   role: ['CxO', 'Practice Head', 'Account Head', 'PMO', 'RMG', 'Project Manager', 'Employee']
    // }
  },
  {
    path: 'app-list-time-sheet',
    component: ListTimeSheetComponent,
    // canActivate: [AuthGuard, RoleGuard],
    // data: {
    //   role: ['CxO', 'Practice Head', 'Account Head', 'PMO', 'RMG', 'Project Manager', 'Employee']
    // }
  },
  {
    path: 'app-view-time-sheet',
    component: TimesheetViewComponent,
    // canActivate: [AuthGuard, RoleGuard],
    // data: {
    //   role: ['CxO', 'Practice Head', 'Account Head', 'PMO', 'RMG', 'Project Manager', 'Employee']
    // }
  },
  {
    path: 'app-timesheet-day-view',
    component: TimesheetDayViewComponent,
    // canActivate: [AuthGuard, RoleGuard],
    // data: {
    //   role: ['CxO', 'Practice Head', 'Account Head', 'PMO', 'RMG', 'Project Manager', 'Employee']
    // }
  },
  {
    path: 'app-time-sheet-status',
    component: TimeSheetStatusComponent,
    // canActivate: [AuthGuard, RoleGuard],
    // data: {
    //   role: ['CxO', 'Practice Head', 'Account Head', 'PMO', 'RMG', 'Project Manager', 'Employee']
    // }
  },
  {
    path: 'app-add-edit-task-component',
    component: AddEditTaskComponentComponent,
    // canActivate: [AuthGuard, RoleGuard],
    // data: {
    //   role: ['CxO', 'Practice Head', 'Account Head', 'PMO', 'RMG', 'Project Manager']
    // }
  },
  {
    path: 'app-timesheet-month-view',
    component: TimesheetMonthViewComponent,
    // canActivate: [AuthGuard, RoleGuard],
    // data: {
    //   role: ['CxO', 'Practice Head', 'Account Head', 'PMO', 'RMG', 'Project Manager', 'Employee']
    // }
  },
  {
    path: 'app-task-list-component',
    component: TaskListComponentComponent,
    // canActivate: [AuthGuard, RoleGuard],
    // data: {
    //   role: ['CxO', 'Practice Head', 'Account Head', 'PMO', 'RMG', 'Project Manager']
    // }
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes /*, { onSameUrlNavigation: 'reload' }*/),
    // JwtModule.forRoot({
    //   config: {
    //     tokenGetter: tokenGetter,
    //   },
    // }),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}
