import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FeaturesRoutingModule } from './features-routing.module';
import { FeaturesComponent } from './features.component';
import { TimesheetViewComponent } from './portal/timesheet/timesheet-view/timesheet-view.component';
import { TaskCreateComponent } from './portal/timesheet/task-create/task-create.component';
import { TimesheetMonthViewComponent } from './portal/timesheet/timesheet-month-view/timesheet-month-view.component';
import { TimeSheetStatusComponent } from './portal/timesheet/time-sheet-status/time-sheet-status.component';
import { AddEditTaskComponentComponent } from './portal/task/add-edit-task-component/add-edit-task-component.component';
import { NgxPaginationModule } from 'ngx-pagination';

@NgModule({
  declarations: [FeaturesComponent, TimesheetViewComponent, TaskCreateComponent, TimesheetMonthViewComponent, ],
  imports: [CommonModule, FeaturesRoutingModule,NgxPaginationModule],
  providers: [
    AddEditTaskComponentComponent, // Add this line to register the component
  ],
})
export class FeaturesModule {}
