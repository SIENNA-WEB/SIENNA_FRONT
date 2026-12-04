import { Injectable, signal } from '@angular/core';
import { retornoComercial } from '../guards/acceso.guard';
@Injectable({providedIn:'root'})
export class AccesoModalService {
 private readonly estado=signal<{volver:string;modo:'login'|'registro'}|null>(null);
 readonly solicitud=this.estado.asReadonly();
 abrir(volver:string,modo:'login'|'registro'='login'){const destino=retornoComercial(volver);if(destino)this.estado.set({volver:destino,modo});}
 cerrar(){this.estado.set(null);}
}
