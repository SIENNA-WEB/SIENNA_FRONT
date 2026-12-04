import { PRODUCTOS_DEMO } from './productos-demo';
import { generarLooks, preferenciasIniciales, tipoPrenda, imagenPieza, type PreferenciasStyle } from './style-studio';
const pref:PreferenciasStyle={...preferenciasIniciales(),estilos:['Minimalista'],tallaSuperior:'CH',tallaInferior:'M',presupuesto:3000};
describe('Style Studio · reglas de outfits',()=>{
  it('recomienda combinaciones de la colección con tallas distintas y variantes vigentes',()=>{
    const looks=generarLooks(PRODUCTOS_DEMO,pref);expect(looks.length).toBeGreaterThan(0);
    for(const l of looks){expect(l.total).toBeLessThanOrEqual(pref.presupuesto);expect(new Set(l.piezas.map(p=>p.producto.id)).size).toBe(l.piezas.length);for(const p of l.piezas){expect(p.producto.categoria).toBe('Mujer');expect(p.variante.stock).toBeGreaterThan(0);expect(p.variante.talla).toBe(tipoPrenda(p.producto)==='inferior'?'M':'CH');}}
  });
  it('respeta un presupuesto insuficiente sin inventar productos',()=>expect(generarLooks(PRODUCTOS_DEMO,{...pref,presupuesto:1})).toEqual([]));
  it('respeta la prenda de referencia',()=>{const looks=generarLooks(PRODUCTOS_DEMO,pref,1);expect(looks.length).toBeGreaterThan(0);expect(looks.every(l=>l.piezas.some(p=>p.producto.id===1))).toBe(true);});
  it('no recomienda tallas agotadas ni productos sin variantes elegibles',()=>{const p=PRODUCTOS_DEMO[0];const looks=generarLooks([{...p,variantes:p.variantes.map(v=>({...v,stock:0,disponible:false}))}],pref);expect(looks).toEqual([]);});
  it('separa infantil de adulto y utiliza tallas infantiles',()=>{const looks=generarLooks(PRODUCTOS_DEMO,{...pref,categoria:'Infantil',tallaSuperior:'6',tallaInferior:'8'});expect(looks.length).toBeGreaterThan(0);expect(looks.every(l=>l.piezas.every(p=>p.producto.categoria==='Infantil'))).toBe(true);});
  it('respeta el tipo comercial configurado por administración',()=>{const p=PRODUCTOS_DEMO[0];expect(generarLooks([{...p,recomendacion:{tipo:'otra'}}],pref)).toEqual([]);});
  it('no muestra fotografías de otro color',()=>{const p=PRODUCTOS_DEMO[0];expect(imagenPieza({producto:p,variante:{...p.variantes[0],color:'Sin foto'}})).toBe('/imagenes/sin-imagen.svg');});
});

describe('Style Studio V2 · búsqueda flexible y presupuesto',()=>{
  it('permite descubrir looks sin talla elegida en las tres colecciones',()=>{
    for(const categoria of ['Mujer','Hombre','Infantil'] as const){
      const looks=generarLooks(PRODUCTOS_DEMO,{...preferenciasIniciales(),categoria,presupuesto:3500});
      expect(looks.length).toBeGreaterThan(0);
      expect(looks.every(l=>l.piezas.every(p=>p.producto.categoria===categoria&&p.variante.stock>0&&p.variante.disponible))).toBe(true);
    }
  });
  it('no relaja automáticamente una talla explícita incompatible',()=>{
    expect(generarLooks(PRODUCTOS_DEMO,{...pref,tallaSuperior:'NO-EXISTE',tallaInferior:''})).toEqual([]);
  });
  it('no requiere talla inferior para vestidos y conjuntos',()=>{
    const looks=generarLooks(PRODUCTOS_DEMO,{...pref,tallaInferior:''},1);
    expect(looks.length).toBeGreaterThan(0);
    expect(looks.every(l=>l.piezas.some(p=>p.producto.id===1&&p.variante.talla==='CH'))).toBe(true);
  });
  it('calcula el mínimo real y permite buscar explícitamente con ese presupuesto',()=>{
    const p={...pref,presupuesto:Number.MAX_SAFE_INTEGER};
    const minimo=generarLooks(PRODUCTOS_DEMO,p,undefined,'precio')[0].total;
    expect(generarLooks(PRODUCTOS_DEMO,{...p,presupuesto:minimo-1})).toEqual([]);
    expect(generarLooks(PRODUCTOS_DEMO,{...p,presupuesto:minimo}).length).toBeGreaterThan(0);
  });
});
