import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'catalogo', pathMatch: 'full' },
  {
    path: 'catalogo',
    loadComponent: () => import('./pages/catalogo/catalogo.page').then((m) => m.CatalogoPage),
  },
  {
    path: 'categoria/:slug',
    loadComponent: () => import('./pages/catalogo/catalogo.page').then((m) => m.CatalogoPage),
  },
  {
    path: 'buscar',
    loadComponent: () => import('./pages/buscar/buscar.page').then((m) => m.BuscarPage),
  },
  {
    path: 'producto/:id',
    loadComponent: () => import('./pages/detalle/detalle.page').then((m) => m.DetallePage),
  },
  {
    path: 'acerca',
    loadComponent: () => import('./pages/acerca/acerca.page').then((m) => m.AcercaPage),
  },
  { path: '**', redirectTo: 'catalogo' },
];
