import { AfterViewInit, Component, ElementRef, inject, input, viewChild } from '@angular/core';
import { CuentaConectada } from '../../pages/cuenta-conectada/cuenta-conectada';
import { AccesoModalService } from '../../services/acceso-modal.service';
import { IntegrationApi } from '../../services/integration-api.service';
@Component({selector:'app-acceso-modal',imports:[CuentaConectada],template:`<dialog #ventana aria-labelledby="acceso-modal-titulo" (cancel)="cancelar($event)"><div class="cabecera"><div><small>THE SIENNA CLUB</small><h2 id="acceso-modal-titulo">Bienvenida a SIENNA.</h2></div><button type="button" aria-label="Cerrar acceso" [disabled]="formulario()?.busy()" (click)="cerrar()">×</button></div><app-cuenta-conectada [modalVolver]="volver()" [modalModo]="modo()" (accesoCompletado)="completar()"/></dialog>`,styles:[`dialog{box-sizing:border-box;width:min(540px,calc(100% - 28px));max-height:90dvh;overflow:auto;border:1px solid #ded6cf;padding:0;background:white;color:#292321;box-shadow:0 20px 80px #0003}dialog::backdrop{background:#251b1a99}.cabecera{display:flex;align-items:start;justify-content:space-between;gap:12px;padding:28px 28px 0}.cabecera small{letter-spacing:.16em;color:#88756d;font-size:10px}.cabecera h2{font:400 34px 'Bodoni Moda',Georgia,serif;margin:8px 0}.cabecera button{background:#f4eee8;border:0;width:38px;height:38px;display:grid;place-items:center;flex:none;font-size:24px;cursor:pointer;color:inherit}.cabecera button:disabled{opacity:.4}`]})
export class AccesoModal implements AfterViewInit {
 readonly volver=input.required<string>();readonly modo=input<'login'|'registro'>('login');
 readonly modal=inject(AccesoModalService);private readonly api=inject(IntegrationApi);
 readonly ventana=viewChild.required<ElementRef<HTMLDialogElement>>('ventana');readonly formulario=viewChild(CuentaConectada);
 ngAfterViewInit(){this.ventana().nativeElement.showModal();}
 completar(){this.ventana().nativeElement.close();this.modal.cerrar();}
 cancelar(event:Event){event.preventDefault();this.cerrar();}
 cerrar(){if(this.formulario()?.busy())return;if(this.api.mfaPendiente())this.api.limpiar();this.ventana().nativeElement.close();this.modal.cerrar();}
}
