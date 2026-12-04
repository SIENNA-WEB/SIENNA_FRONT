import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'mujer' },
  ...(['mujer', 'hombre', 'infantil'] as const).map((path) => ({
    path,
    pathMatch: 'full' as const,
    data: { home: path },
    loadComponent: () => import('./pages/inicio/inicio').then((m) => m.Inicio),
  })),

  {
    path: 'style-studio',
    loadComponent: () => import('./pages/style-studio/style-studio').then(m => m.StyleStudio),
  },
  {
    path: 'catalogo',
    loadComponent: () => import('./pages/catalogo/catalogo').then((m) => m.Catalogo),
  },
  {
    path: 'producto/:id',
    loadComponent: () =>
      import('./pages/detalle-producto/detalle-producto').then((m) => m.DetalleProducto),
  },
  { path: 'cuenta-conectada', loadComponent: () => import('./pages/cuenta-conectada/cuenta-conectada').then(m=>m.CuentaConectada) },
  { path: 'pago-conectado', loadComponent: () => import('./pages/pago-conectado/pago-conectado').then(m=>m.PagoConectado) },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login').then((m) => m.Login),
  },
  {
    path: 'registro',
    loadComponent: () => import('./pages/registro/registro').then((m) => m.Registro),
  },
  {
    path: 'perfil',
    loadComponent: () => import('./pages/perfil/perfil').then((m) => m.Perfil),
  },
  {
    path: 'carrito',
    loadComponent: () => import('./pages/carrito/carrito').then((m) => m.Carrito),
  },
  {
    path: 'checkout',
    loadComponent: () => import('./pages/checkout/checkout').then((m) => m.Checkout),
  },
  {
    path: 'pedidos',
    loadComponent: () => import('./pages/pedidos/pedidos').then((m) => m.Pedidos),
  },
  {
    path: 'personal',
    loadComponent: () => import('./pages/personal/personal').then((m) => m.Personal),
  },
  {
    path: 'administracion',
    loadComponent: () =>
      import('./pages/administracion/administracion').then((m) => m.Administracion),
  },
  {
    path: 'personal/:seccion/:id',
    loadComponent: () => import('./pages/personal/personal').then((m) => m.Personal),
  },
  {
    path: 'personal/:seccion',
    loadComponent: () => import('./pages/personal/personal').then((m) => m.Personal),
  },
  {
    path: 'administracion/:seccion/:id/:accion',
    loadComponent: () =>
      import('./pages/administracion/administracion').then((m) => m.Administracion),
  },
  {
    path: 'administracion/:seccion/:id',
    loadComponent: () =>
      import('./pages/administracion/administracion').then((m) => m.Administracion),
  },
  {
    path: 'administracion/:seccion',
    loadComponent: () =>
      import('./pages/administracion/administracion').then((m) => m.Administracion),
  },

  { path: '**', redirectTo: 'catalogo' },
];
