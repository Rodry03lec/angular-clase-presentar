import { Routes } from '@angular/router';
import { AppLayout } from './layout/component/app.layout';
import { Mapa } from './mapa/mapa';

export const routes: Routes = [
  {
    path:'',
    component:Mapa
  }
];
