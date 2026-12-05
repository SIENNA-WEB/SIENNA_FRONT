import { Component } from '@angular/core';
import { SUCURSAL_DEMO } from '../../data/sucursal-demo';

/** Información de retiro; no selecciona tarifas ni confirma disponibilidad. */
@Component({
  selector: 'app-retiro-sucursal',
  standalone: true,
  template: `
    <section class="retiro" aria-label="Recoge en tienda">
      <div class="metodo">
        <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 10h18L19 4H5l-2 6Zm1 0v10h16V10M9 20v-6h6v6M3 10c0 3 5 3 5 0 0 3 8 3 8 0 0 3 5 3 5 0" stroke-linejoin="round"/></svg>
        <strong>Recoge en tienda</strong>
        <span class="gratis">GRATIS</span>
      </div>
      <div class="ubicacion">
        <strong class="sucursal">{{ sucursal.nombre }} · Galerías Laguna</strong>
        <p>{{ sucursal.direccion }}</p>
        <div class="estimacion">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          <span>{{ sucursal.preparacionEstimada }}</span>
        </div>
      </div>
      <p class="aviso">Espera el aviso de que tu pedido está listo antes de acudir. Sucursal de referencia académica.</p>
    </section>
  `,
  styles: [`
    :host{display:block;min-width:0;margin:0 0 18px;color:#292421}
    .retiro{border:1px solid #dcd4cc;border-radius:8px;background:#fff;overflow:hidden}
    .metodo{display:flex;align-items:center;gap:9px;padding:14px 15px;background:#faf8f5;border-bottom:1px solid #e6e0da;font-size:13px;line-height:1.4}
    .metodo svg,.estimacion svg{flex:none}
    .gratis{margin-left:auto;white-space:nowrap;font-size:11px;font-weight:700;letter-spacing:.05em}
    .ubicacion{padding:15px;display:grid;gap:7px}
    .sucursal{font-size:13px;line-height:1.45;overflow-wrap:anywhere}
    .ubicacion p,.aviso{margin:0;font-size:12px;line-height:1.6;color:#685f58;overflow-wrap:anywhere}
    .estimacion{display:flex;align-items:flex-start;gap:7px;margin-top:3px;font-size:12px;line-height:1.5;color:#52453c}
    .estimacion svg{margin-top:1px}
    .aviso{border-top:1px solid #eee8e3;padding:11px 15px;font-size:11px}
    @media(max-width:420px){.metodo,.ubicacion,.aviso{padding-left:12px;padding-right:12px}}
  `],
})
export class RetiroSucursal {
  readonly sucursal = SUCURSAL_DEMO;
}
