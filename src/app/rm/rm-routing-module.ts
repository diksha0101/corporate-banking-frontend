import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ClientCreate} from './client/client-create/client-create';
import { ClientList } from './client/client-list/client-list';
import { ClientDetails } from './client/client-details/client-details';
import { CreditCreate } from './credit/credit-create/credit-create';
import { CreditList } from './credit/credit-list/credit-list';

const routes: Routes = [
  { path: 'clients/new', component: ClientCreate },
  { path: 'clients', component: ClientList },
  { path: 'clients/:id', component: ClientDetails },
  { path: 'credits/new', component: CreditCreate },
  { path: 'credits', component: CreditList}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RmRoutingModule {}
