import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

import { RmRoutingModule } from './rm-routing-module';
import { ClientCreate} from '../rm/client/client-create/client-create';
import { ClientList } from '../rm/client/client-list/client-list';
import { ClientDetails } from '../rm/client/client-details/client-details';
import { CreditCreate } from './credit/credit-create/credit-create';
import { CreditList } from './credit/credit-list/credit-list';

@NgModule({
  declarations: [
    ClientCreate,
    ClientList,
    ClientDetails,
    CreditCreate,
    CreditList
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    RmRoutingModule
  ]
})
export class RmModule {}
