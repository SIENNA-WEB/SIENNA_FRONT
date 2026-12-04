import { Routes } from '@angular/router';
import { requiereRol, flujoCliente, accesoComercial, bolsaPublica } from './guards/acceso.guard';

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
  { path: 'bolsa-conectada', canActivate: [bolsaPublica()], loadComponent: () => import('./pages/bolsa-conectada/bolsa-conectada').then(m=>m.BolsaConectada) },
  { path: 'pago-conectado', canActivate: [flujoCliente('/checkout','/bolsa-conectada?finalizar=pendiente'), requiereRol('customer')], loadComponent: () => import('./pages/pago-conectado/pago-conectado').then(m=>m.PagoConectado) },
  {
    path: 'login',
    canActivate: [accesoComercial()],
    loadComponent: () => import('./pages/login/login').then((m) => m.Login),
  },
  {
    path: 'registro',
    canActivate: [accesoComercial(true)],
    loadComponent: () => import('./pages/registro/registro').then((m) => m.Registro),
  },
  {
    path: 'perfil',
    canActivate: [flujoCliente('/perfil')],
    loadComponent: () => import('./pages/perfil/perfil').then((m) => m.Perfil),
  },
  {
    path: 'carrito',
    canActivate: [bolsaPublica(true)],
    loadComponent: () => import('./pages/carrito/carrito').then((m) => m.Carrito),
  },
  {
    path: 'checkout',
    canActivate: [flujoCliente('/checkout','/bolsa-conectada?finalizar=pendiente')],
    loadComponent: () => import('./pages/checkout/checkout').then((m) => m.Checkout),
  },
  {
    path: 'pedidos',
    canActivate: [flujoCliente('/pedidos')],
    loadComponent: () => import('./pages/pedidos/pedidos').then((m) => m.Pedidos),
  },
  {
    canActivate: [requiereRol('employee', true)],
    runGuardsAndResolvers: 'always',
    path: 'personal',
    loadComponent: () => import('./pages/personal/personal').then((m) => m.Personal),
  },
  {
    canActivate: [requiereRol('admin', true)],
    runGuardsAndResolvers: 'always',
    path: 'administracion',
    loadComponent: () =>
      import('./pages/administracion/administracion').then((m) => m.Administracion),
  },
  {
    canActivate: [requiereRol('employee', true)],
    runGuardsAndResolvers: 'always',
    path: 'personal/:seccion/:id',
    loadComponent: () => import('./pages/personal/personal').then((m) => m.Personal),
  },
  {
    canActivate: [requiereRol('employee', true)],
    runGuardsAndResolvers: 'always',
    path: 'personal/:seccion',
    loadComponent: () => import('./pages/personal/personal').then((m) => m.Personal),
  },
  {
    canActivate: [requiereRol('admin', true)],
    runGuardsAndResolvers: 'always',
    path: 'administracion/:seccion/:id/:accion',
    loadComponent: () =>
      import('./pages/administracion/administracion').then((m) => m.Administracion),
  },
  {
    canActivate: [requiereRol('admin', true)],
    runGuardsAndResolvers: 'always',
    path: 'administracion/:seccion/:id',
    loadComponent: () =>
      import('./pages/administracion/administracion').then((m) => m.Administracion),
  },
  {
    canActivate: [requiereRol('admin', true)],
    runGuardsAndResolvers: 'always',
    path: 'administracion/:seccion',
    loadComponent: () =>
      import('./pages/administracion/administracion').then((m) => m.Administracion),
  },

  { path: 'acceso-denegado', loadComponent: () => import('./pages/acceso-denegado/acceso-denegado').then(m => m.AccesoDenegado) },
  { path: '**', redirectTo: 'catalogo' },
];
