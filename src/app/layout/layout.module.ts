import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { Layout } from './layout';
import { Header } from './header/header';
import { Sidebar } from './sidebar/sidebar';

@NgModule({
  declarations: [
    Layout,
    Header,
    Sidebar
  ],
  imports: [
    CommonModule,
    RouterModule
  ],
  exports: [
    Layout,
    Header,
    Sidebar
  ]
})
export class LayoutModule {}
