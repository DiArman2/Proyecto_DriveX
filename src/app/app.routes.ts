import { Routes } from '@angular/router';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './services/auth.service';
import { RoleSelectComponent } from './pages/role-select/role-select';
import { ClienteListComponent } from './pages/cliente/cliente-list/cliente-list';
import { ClienteDetailComponent } from './pages/cliente/cliente-detail/cliente-detail';
import { PropietarioDashboardComponent } from './pages/propietario/propietario-dashboard/propietario-dashboard';
import { PropertyRead } from '@angular/compiler';
import { PropietarioNuevoComponent } from './pages/propietario/propietario-nuevo/propietario-nuevo';

function clienteGuard() {
  const auth = inject(AuthService);
  const router = inject(Router);
  if (auth.role() === 'cliente') return true;
  router.navigate(['/']);
  return false;
}

function propietarioGuard() {
  const auth = inject(AuthService);
  const router = inject(Router);
  if (auth.role() === 'propietario') return true;
  router.navigate(['/']);
  return false;
}

export const routes: Routes = [
  {
    path: '',
    component: RoleSelectComponent,
  },
  {
    path: 'cliente',
    component:ClienteListComponent,
  },
  {
    path: 'cliente/:id',
    component: ClienteDetailComponent,
  },
  {
    path: 'propietario',
    component: PropietarioDashboardComponent,
  
  },
  {
    path: 'propietario/nuevo',
    component: PropietarioNuevoComponent,
  },
  {
    path: '**',
    redirectTo: '',
  },
];
