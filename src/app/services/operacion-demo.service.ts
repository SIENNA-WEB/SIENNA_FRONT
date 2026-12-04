import { SUCURSAL_DEMO } from '../data/sucursal-demo';
import { Injectable, signal } from '@angular/core';
export type EstadoPedido = 'Recibido' | 'En preparación' | 'Listo para recoger' | 'Entregado';
export interface PedidoDemo { id: number; cliente: string; correo: string; fecha: string; estado: EstadoPedido; total: number; articulos: string; sucursal: string; folio?:string; entrega?:string; }
export interface UsuarioDemo { id: number; nombre: string; correo: string; rol: 'Cliente' | 'Personal' | 'Administrador'; activo: boolean; }
@Injectable({ providedIn: 'root' })
export class OperacionDemoService {
  readonly pedidos = signal<PedidoDemo[]>([
    { id: 1042, cliente: 'Andrea Ruiz', correo: 'andrea@ejemplo.com', fecha: '25/10/2026', estado: 'Recibido', total: 1998, articulos: '1 × Vestido midi de lino (CH / Beige) · 1 × Blusa de manga larga (CH / Negro)', sucursal: SUCURSAL_DEMO.nombre },
    { id: 1043, cliente: 'Carlos López', correo: 'carlos@ejemplo.com', fecha: '25/10/2026', estado: 'En preparación', total: 899, articulos: '1 × Camisa de algodón (G / Blanco)', sucursal: SUCURSAL_DEMO.nombre },
    { id: 1044, cliente: 'Valeria Torres', correo: 'valeria@ejemplo.com', fecha: '24/10/2026', estado: 'Listo para recoger', total: 749, articulos: '1 × Conjunto casual infantil (6 / Azul)', sucursal: SUCURSAL_DEMO.nombre },
    { id: 1045, cliente: 'Fernanda Díaz', correo: 'fernanda@ejemplo.com', fecha: '24/10/2026', estado: 'Entregado', total: 1299, articulos: '1 × Vestido midi de lino (CH / Negro)', sucursal: SUCURSAL_DEMO.nombre },
  ]);
  readonly usuarios = signal<UsuarioDemo[]>([
    { id: 1, nombre: 'Hugo Sánchez', correo: 'hugo@ejemplo.com', rol: 'Administrador', activo: true },
    { id: 2, nombre: 'Mario Ruiz', correo: 'mario@ejemplo.com', rol: 'Personal', activo: true },
    { id: 3, nombre: 'Elena Soto', correo: 'elena@ejemplo.com', rol: 'Administrador', activo: true },
    { id: 4, nombre: 'Andrea Ruiz', correo: 'andrea@ejemplo.com', rol: 'Cliente', activo: true },
    { id: 5, nombre: 'Carlos López', correo: 'carlos@ejemplo.com', rol: 'Cliente', activo: true },
    { id: 6, nombre: 'Valeria Torres', correo: 'valeria@ejemplo.com', rol: 'Cliente', activo: true },
    { id: 7, nombre: 'Fernanda Díaz', correo: 'fernanda@ejemplo.com', rol: 'Cliente', activo: true },
  ]);
  readonly pagos = signal([...this.pedidos().map((p,i)=>({id:p.id,referencia:`PAG-${String(i+1).padStart(3,'0')}`,monto:p.total}))]);
  registrarCompra(datos:Omit<PedidoDemo,'id'|'estado'|'folio'>){const id=Math.max(1045,...this.pedidos().map(p=>p.id))+1;const folio=`SIENNA-DEMO-${id}`;const pedido:PedidoDemo={...datos,id,folio,estado:'Recibido'};this.pedidos.update(xs=>[pedido,...xs]);this.pagos.update(xs=>[{id,referencia:`PAG-DEMO-${id}`,monto:datos.total},...xs]);return pedido;}
  confirmarEntrega(id:number,folio:string){const p=this.pedidos().find(x=>x.id===id);return !!p&&p.estado==='Listo para recoger'&&folio.trim().toUpperCase()===(p.folio??`SIENNA-DEMO-${id}`)&&this.transicion(id,'Entregado');}
  cambiarEstado(id: number, estado: EstadoPedido): boolean { return estado !== 'Entregado' && this.transicion(id, estado); }
  private transicion(id: number, estado: EstadoPedido): boolean { const orden: EstadoPedido[] = ['Recibido','En preparación','Listo para recoger','Entregado']; const pedido = this.pedidos().find(x => x.id === id); if (!pedido || orden.indexOf(estado) !== orden.indexOf(pedido.estado) + 1) return false; this.pedidos.update(xs => xs.map(x => x.id === id ? { ...x, estado, ...(estado==='Entregado'?{entrega:new Date().toLocaleString('es-MX')}: {}) } : x)); return true; }
  guardarUsuario(u: UsuarioDemo):string|null {
    const anterior=this.usuarios().find(x=>x.id===u.id);const correo=u.correo.trim().toLowerCase();
    if(!u.nombre.trim()||! /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo))return 'Revisa nombre y correo.';
    if(this.usuarios().some(x=>x.id!==u.id&&x.correo.toLowerCase()===correo))return 'El correo ya está registrado.';
    if((anterior?.rol==='Cliente')!==(u.rol==='Cliente')&&anterior)return 'No conviertas cuentas de clientes en cuentas internas ni al revés.';
    if(!anterior&&u.rol!=='Personal')return 'El alta interna corresponde a personal de tienda.';
    if(anterior?.rol==='Administrador'&&anterior.activo&&(!u.activo||u.rol!=='Administrador')&&this.usuarios().filter(x=>x.rol==='Administrador'&&x.activo).length<=1)return 'Debe quedar al menos un administrador activo.';
    const registro={...u,id:anterior?u.id:Math.max(0,...this.usuarios().map(x=>x.id))+1,nombre:u.nombre.trim(),correo};
    this.usuarios.update(xs=>anterior?xs.map(x=>x.id===u.id?registro:x):[...xs,registro]);return null;
  }
}
