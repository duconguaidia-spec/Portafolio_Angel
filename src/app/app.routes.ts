import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, RedirectCommand, Router, Routes } from '@angular/router';
import { PROJECTS } from './data/projects.data';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'Ángel Ducon · Portafolio',
    loadComponent: () => import('./pages/inicio/inicio').then((page) => page.Inicio),
  },
  {
    path: 'proyectos/:id',
    resolve: {
      project: (route: ActivatedRouteSnapshot) => {
        const router = inject(Router);
        const project = PROJECTS.find((entry) => entry.id === route.paramMap.get('id'));
        return project ?? new RedirectCommand(router.createUrlTree(['/'], { fragment: 'proyectos' }));
      },
    },
    title: (route) => {
      const project = PROJECTS.find((entry) => entry.id === route.paramMap.get('id'));
      return `${project?.title ?? 'Proyectos'} · Ángel Ducon`;
    },
    loadComponent: () => import('./pages/proyecto-detalle/proyecto-detalle').then((page) => page.ProyectoDetalle),
  },
  { path: '**', redirectTo: '' },
];
