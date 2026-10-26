import { Injectable, signal } from '@angular/core';
export type EstadoPedido = 'Recibido' | 'En preparación' | 'Listo para recoger' | 'Entregado';
export interface PedidoDemo { id: number; cliente: string; correo: string; fecha: string; estado: EstadoPedido; total: number; articulos: string; sucursal: string; }
export interface ProductoDemo { id: number; nombre: string; categoria: string; marca: string; precio: number; stock: number; reservados: number; sku: string; talla: string; color: string; activo: boolean; }
export interface UsuarioDemo { id: number; nombre: string; correo: string; rol: 'Cliente' | 'Personal' | 'Administrador'; activo: boolean; }
@Injectable({ providedIn: 'root' })
export class OperacionDemoService {
  readonly pedidos = signal<PedidoDemo[]>([
    { id: 1042, cliente: 'Andrea Ruiz', correo: 'andrea@ejemplo.com', fecha: '25/10/2026', estado: 'Recibido', total: 1147, articulos: 'Vestido beige (M) · Blusa negra (S)', sucursal: 'Sucursal Centro' },
    { id: 1043, cliente: 'Carlos López', correo: 'carlos@ejemplo.com', fecha: '25/10/2026', estado: 'En preparación', total: 599, articulos: 'Camisa blanca (L)', sucursal: 'Sucursal Centro' },
    { id: 1044, cliente: 'Valeria Torres', correo: 'valeria@ejemplo.com', fecha: '24/10/2026', estado: 'Listo para recoger', total: 1299, articulos: 'Conjunto azul (M)', sucursal: 'Sucursal Centro' },
    { id: 1045, cliente: 'Fernanda Díaz', correo: 'fernanda@ejemplo.com', fecha: '24/10/2026', estado: 'Entregado', total: 849, articulos: 'Vestido negro (S)', sucursal: 'Sucursal Centro' },
  ]);
  readonly productos = signal<ProductoDemo[]>([
    { id: 1, nombre: 'Vestido beige', marca: 'Sienna', categoria: 'Vestidos', precio: 849, stock: 12, reservados: 2, talla: "M", color: "Beige", sku: 'VES-BEI-M', activo: true },
    { id: 2, nombre: 'Blusa negra', marca: 'Sienna', categoria: 'Blusas', precio: 298, stock: 8, reservados: 1, talla: "S", color: "Negro", sku: 'BLU-NEG-S', activo: true },
    { id: 3, nombre: 'Camisa blanca', marca: 'Línea Norte', categoria: 'Camisas', precio: 599, stock: 18, reservados: 3, talla: "L", color: "Blanco", sku: 'CAM-BLA-L', activo: true },
    { id: 4, nombre: 'Conjunto azul', marca: 'Sienna', categoria: 'Conjuntos', precio: 1299, stock: 5, reservados: 1, talla: "M", color: "Azul", sku: 'CON-AZU-M', activo: true },
    { id: 5, nombre: 'Vestido negro', marca: 'Línea Norte', categoria: 'Vestidos', precio: 849, stock: 0, reservados: 0, talla: "S", color: "Negro", sku: 'VES-NEG-S', activo: false },
  ]);
  readonly usuarios = signal<UsuarioDemo[]>([
    { id: 1, nombre: 'Hugo Sánchez', correo: 'hugo@ejemplo.com', rol: 'Administrador', activo: true },
    { id: 2, nombre: 'Mario Ruiz', correo: 'mario@ejemplo.com', rol: 'Personal', activo: true },
    { id: 3, nombre: 'Elena Soto', correo: 'elena@ejemplo.com', rol: 'Administrador', activo: true },
    { id: 4, nombre: 'Andrea Ruiz', correo: 'andrea@ejemplo.com', rol: 'Cliente', activo: true },
  ]);
  cambiarEstado(id: number, estado: EstadoPedido) { this.pedidos.update(xs => xs.map(x => x.id === id ? { ...x, estado } : x)); }
  ajustarStock(id: number, cantidad: number) { this.productos.update(xs => xs.map(x => x.id === id ? { ...x, stock: Math.max(0, x.stock + cantidad) } : x)); }
  guardarVariante(p: ProductoDemo) { this.productos.update(xs => xs.map(x => x.id === p.id ? { ...p } : x)); }
  guardarProducto(p: ProductoDemo) { this.productos.update(xs => xs.map(x => x.id === p.id ? { ...p } : x)); }
  guardarUsuario(u: UsuarioDemo) { this.usuarios.update(xs => xs.map(x => x.id === u.id ? { ...u } : x)); }
}
