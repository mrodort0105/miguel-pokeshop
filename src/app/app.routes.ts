import { Routes } from '@angular/router';

// UT3: una sola página. El enrutado con varias páginas llega en la UT4.
export const routes: Routes = [
  { path: '', loadComponent: () => import('./home/home.page').then((m) => m.HomePage) },
  { path: '**', redirectTo: '' },
];
