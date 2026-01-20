import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { CreditReviewComponent } from './credit-review/credit-review';

const routes: Routes = [
  {
    path: '',
    component: CreditReviewComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AnalystRoutingModule {}
