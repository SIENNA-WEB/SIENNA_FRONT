import { ESTILOS, OCASIONES, TIPOS_PRENDA } from '../data/style-studio';
import { Injectable, computed, signal } from '@angular/core';
import { PRODUCTOS_DEMO, ProductoDemo, VarianteDemo } from '../data/productos-demo';
import { CATEGORIAS_CATALOGO, CategoriaProducto } from '../data/catalogo-taxonomia';

export type ProductoGestion = ProductoDemo & { activo: boolean };
export type ProductoEdicion = Omit<ProductoGestion, 'id' | 'demo'>;
@Injectable({ providedIn: 'root' })
export class CatalogoGestionDemoService {
  private readonly estado = signal<ProductoGestion[]>(PRODUCTOS_DEMO.map(p => ({ ...p, activo: true })));
  readonly todos = this.estado.asReadonly();
  readonly publicados = computed(() => this.todos().filter(p => p.activo));
  readonly variantes = computed(() => this.todos().flatMap(p => p.variantes.map(v => ({ producto: p, variante: v }))));
  private readonly taxonomia = signal(CATEGORIAS_CATALOGO.map(c=>({...c,subcategorias:c.subcategorias.map(s=>({...s}))})));
  readonly categorias = this.taxonomia.asReadonly();
  readonly movimientos = signal<{id:number; producto:string; variante:string; antes:number; despues:number; motivo:string; fecha:string; responsable:string}[]>([]);
  guardarSubcategoria(categoria:CategoriaProducto, id:string|null, nombre:string):string|null {
    nombre=nombre.trim(); const grupo=this.categorias().find(c=>c.nombre===categoria);
    if(!grupo||!nombre||nombre.length>60)return 'Escribe un nombre de hasta 60 caracteres.';
    const clave=nombre.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
    if(!clave||grupo.subcategorias.some(s=>s.id!==id&&(s.id===clave||s.nombre.toLowerCase()===nombre.toLowerCase())))return 'La subcategoría ya existe o el nombre no es válido.';
    if(id&&!grupo.subcategorias.some(s=>s.id===id))return 'Subcategoría no encontrada.';
    this.taxonomia.update(cs=>cs.map(c=>c.nombre!==categoria?c:{...c,subcategorias:id?c.subcategorias.map(s=>s.id===id?{...s,nombre}:s):[...c.subcategorias,{id:clave,nombre}]}));return null;
  }
  quitarSubcategoria(categoria:CategoriaProducto,id:string):string|null {
    if(this.todos().some(p=>p.categoria===categoria&&p.subcategoria===id))return 'Reasigna los productos asociados antes de retirar esta subcategoría.';
    const c=this.categorias().find(c=>c.nombre===categoria);
    if(!c||c.subcategorias.length<=1)return 'Conserva al menos una subcategoría por sección.';
    this.taxonomia.update(cs=>cs.map(c=>c.nombre===categoria?{...c,subcategorias:c.subcategorias.filter(s=>s.id!==id)}:c));return null;
  }
  private nextId = Math.max(0, ...PRODUCTOS_DEMO.map(p => p.id)) + 1;
  guardar(id: number | null, datos: ProductoEdicion): string | null {
    if(datos.recomendacion && ((datos.recomendacion.tipo!==undefined&&!TIPOS_PRENDA.includes(datos.recomendacion.tipo)) || datos.recomendacion.estilos?.some(e=>!ESTILOS.includes(e)) || datos.recomendacion.ocasiones?.some(o=>!OCASIONES.includes(o)))) return 'Revisa las etiquetas de Style Studio.';
    if (!datos.nombre.trim() || !datos.descripcion.trim()) return 'Completa nombre y descripción.';
    if (!this.categorias().some(c => c.nombre === datos.categoria && c.subcategorias.some(s => s.id === datos.subcategoria))) return 'Selecciona una categoría y subcategoría válidas.';
    if (!datos.variantes.length) return 'Registra al menos una variante.';
    const keys = new Set<string>();
    for (const v of datos.variantes) {
      if (!v.talla.trim() || !v.color.trim() || !Number.isSafeInteger(v.stock) || v.stock < 0 || !Number.isFinite(v.precio) || v.precio <= 0) return 'Revisa talla, color, precio positivo y stock entero no negativo.';
      const key = JSON.stringify([v.color.trim().toLowerCase(), v.talla.trim().toLowerCase()]);
      if (keys.has(key)) return 'No se permiten variantes duplicadas de talla y color.';
      keys.add(key);
    }
    if (new Set(datos.variantes.map(v => v.id)).size !== datos.variantes.length || datos.variantes.some(v => this.todos().some(p => p.id !== id && p.variantes.some(x => x.id === v.id)))) return 'Las referencias de variantes deben ser únicas.';
    if (datos.imagenes.some(i => !datos.variantes.some(v => v.color.trim() === i.color))) return 'Cada fotografía debe pertenecer a un color registrado.';
    if (datos.activo && !datos.imagenes.some(i => (i.vista ?? 'frontal') === 'frontal')) return 'Agrega una fotografía frontal antes de publicar.';
    if (id !== null && !this.todos().some(p => p.id === id)) return 'No se encontró el producto.';
    const anterior=this.todos().find(p=>p.id===id);
    if(anterior?.variantes.some(v=>!datos.variantes.some(x=>x.id===v.id)&&v.stock>0))return 'No retires variantes con existencias. Ajusta primero el inventario.';
    if(anterior?.variantes.some(v=>datos.variantes.some(x=>x.id===v.id&&(x.stock!==v.stock||x.color.trim()!==v.color||x.talla.trim()!==v.talla))))return 'Las existencias y la identidad de una variante registrada no se editan desde productos. Usa inventario o crea una nueva variante.';
    const nuevoId = id ?? this.nextId++;
    const variantes: VarianteDemo[] = datos.variantes.map(v => ({ ...v, talla: v.talla.trim(), color: v.color.trim(), disponible: v.stock > 0 }));
    const producto: ProductoGestion = { ...datos, recomendacion: datos.recomendacion ? {...datos.recomendacion, estilos:[...new Set(datos.recomendacion.estilos??[])], ocasiones:[...new Set(datos.recomendacion.ocasiones??[])]} : undefined, id: nuevoId, demo: true, nombre: datos.nombre.trim(), descripcion: datos.descripcion.trim(), variantes, tallas: [...new Set(variantes.map(v => v.talla))], color: variantes[0].color, precio: Math.min(...variantes.map(v => v.precio)), imagenes: datos.imagenes.map(i => ({ ...i })) };
    this.estado.update(xs => id === null ? [...xs, producto] : xs.map(p => p.id === id ? producto : p));
    for(const v of variantes.filter(v=>!anterior?.variantes.some(x=>x.id===v.id)&&v.stock>0))this.registrar(producto.nombre,v.id,0,v.stock,'Alta de variante','Administrador demo');
    return null;
  }
  private registrar(producto:string,variante:string,antes:number,despues:number,motivo:string,responsable:string){this.movimientos.update(xs=>[{id:xs.length+1,producto,variante,antes,despues,motivo,fecha:new Date().toLocaleString('es-MX'),responsable},...xs]);}
  ajustar(productoId: number, varianteId: string, ajuste: number, motivo: string, responsable = "Administrador demo"): string | null {
    if(!motivo.trim())return 'Indica el motivo del ajuste.';
    const v = this.todos().find(p => p.id === productoId)?.variantes.find(x => x.id === varianteId);
    if (!v || !Number.isSafeInteger(ajuste) || ajuste === 0 || !Number.isSafeInteger(v.stock + ajuste) || v.stock + ajuste < 0) return 'El ajuste debe ser un entero distinto de cero y no dejar stock negativo.';
    this.estado.update(xs => xs.map(p => p.id !== productoId ? p : { ...p, variantes: p.variantes.map(x => x.id !== varianteId ? x : { ...x, stock: x.stock + ajuste, disponible: x.stock + ajuste > 0 }) }));
    this.registrar(this.todos().find(p=>p.id===productoId)!.nombre,varianteId,v.stock,v.stock+ajuste,motivo.trim(),responsable);
    return null;
  }
}
