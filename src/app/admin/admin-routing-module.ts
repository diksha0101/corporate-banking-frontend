import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UserManagement } from './user-management/user-management';

const routes: Routes = [
  {
    path: '',
    component: UserManagement
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule {}
