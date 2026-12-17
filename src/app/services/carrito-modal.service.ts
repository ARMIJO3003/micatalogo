import { Injectable, inject } from '@angular/core';
import { ModalController } from '@ionic/angular/standalone';
import { CarritoModalComponent } from '../components/carrito-modal/carrito-modal.component';

@Injectable({ providedIn: 'root' })
export class CarritoModalService {
  private modal = inject(ModalController);

  async abrir(): Promise<void> {
    const m = await this.modal.create({
      component: CarritoModalComponent,
      breakpoints: [0, 0.5, 0.9],
      initialBreakpoint: 0.9,
      handle: true,
      expandToScroll: false,
    });
    await m.present();
  }
}
