import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { Coches } from './pages/coches/coches';
import { MisCoches } from './pages/mis-coches/mis-coches';
import { Agregar } from './pages/agregar/agregar';
import { Editar } from './pages/editar/editar';
import { Carrito } from './pages/carrito/carrito';
import { Estadisticas } from './pages/estadisticas/estadisticas';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'coches', component: Coches, canActivate: [authGuard] },
  { path: 'mis-coches', component: MisCoches, canActivate: [authGuard] },
  { path: 'agregar', component: Agregar, canActivate: [authGuard] },
  { path: 'editar', component: Editar, canActivate: [authGuard] },
  { path: 'carrito', component: Carrito, canActivate: [authGuard] },
  { path: 'estadisticas', component: Estadisticas, canActivate: [authGuard] },
  { path: '**', redirectTo: 'login' },
];
