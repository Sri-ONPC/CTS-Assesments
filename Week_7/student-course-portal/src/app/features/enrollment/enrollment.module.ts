import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { enrollmentRoutes } from './enrollment.routes';

@NgModule({
  imports: [RouterModule.forChild(enrollmentRoutes)]
})
export class EnrollmentModule {}
