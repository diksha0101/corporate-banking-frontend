import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';
import { RoleGuard } from './core/guards/role.guard';
import { Layout } from './layout/layout';


const routes: Routes = [
  {
    path: '',
    component: Layout,
    canActivate: [AuthGuard],
    children: [
      {
        path: 'admin',
        loadChildren: () =>
          import('./admin/admin-module').then(m => m.AdminModule),
        canActivate: [RoleGuard],
        data: { role: 'ADMIN' }
      },
      {
        path: 'rm',
        loadChildren: () =>
          import('./rm/rm-module').then(m => m.RmModule),
        canActivate: [RoleGuard],
        data: { role: 'RM' }
      },
      {
        path: 'analyst',
        loadChildren: () =>
          import('./analyst/analyst-module').then(m => m.AnalystModule),
        canActivate: [RoleGuard],
        data: { role: 'ANALYST' }
      }
    ]
  },
  {
    path: 'login',
    loadChildren: () =>
      import('./auth/auth.module').then(m => m.AuthModule)
  },
  { path: '**', redirectTo: 'login' }
];
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
