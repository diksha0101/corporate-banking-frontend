import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

import { AnalystRoutingModule } from './analyst-routing-module';
import { CreditReviewComponent } from './credit-review/credit-review';

@NgModule({
  declarations: [
    CreditReviewComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    AnalystRoutingModule
  ]
})
export class AnalystModule {}
