import { Routes } from '@angular/router';
import { JugadoresPage } from './features/jugadores/jugadores.page';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', loadComponent: () => import('./home/home.page').then((m) => m.HomePage) },
  {
    path: 'jugadores',
    loadComponent: () => import('./features/jugadores/jugadores.page').then((m) => m.JugadoresPage),
  },
  {
    path: 'ejercicios',
    loadComponent: () =>
      import('./features/ejercicios/ejercicios.page').then((m) => m.EjerciciosPage),
  },
  { path: '**', redirectTo: 'home' },
];
