import { Component, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonButton,
  IonContent,
  IonList,
  IonItem,
  IonThumbnail,
  IonLabel,
  IonIcon,
  IonFooter,
  IonNote,
  ModalController,
  LoadingController,
  AlertController,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { addCircle, removeCircle, close, cartOutline, trash } from 'ionicons/icons';
import { CarritoService, precioFinal } from '../../services/carrito.service';
import { ProductosApiService } from '../../services/productos-api.service';

@Component({
  selector: 'app-carrito-modal',
  templateUrl: './carrito-modal.component.html',
  styles: [
    `
      .total {
        font-size: 18px;
        font-weight: 800;
        color: var(--ion-color-primary);
      }
      .vacio {
        text-align: center;
        padding: 40px 20px;
        color: var(--ion-color-medium);
      }
      .vacio ion-icon {
        font-size: 64px;
      }
      ion-thumbnail {
        border-radius: 12px;
        background: #f4f0ff;
      }
    `,
  ],
  imports: [
    CurrencyPipe,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonButton,
    IonContent,
    IonList,
    IonItem,
    IonThumbnail,
    IonLabel,
    IonIcon,
    IonFooter,
    IonNote,
  ],
})
export class CarritoModalComponent {
  carrito = inject(CarritoService);
  private api = inject(ProductosApiService);
  private modalCtrl = inject(ModalController);
  private cargando = inject(LoadingController);
  private alertas = inject(AlertController);
  precioFinal = precioFinal;

  constructor() {
    addIcons({ addCircle, removeCircle, close, cartOutline, trash });
  }

  cerrar(): void {
    this.modalCtrl.dismiss();
  }

  async confirmar(): Promise<void> {
    const loading = await this.cargando.create({ message: 'Enviando pedido...' });
    await loading.present();
    try {
      const items = this.carrito.items().map((i) => ({
        id: i.producto.id,
        quantity: i.cantidad,
      }));
      const r = await this.api.crearPedido(items);
      await loading.dismiss();
      this.carrito.vaciar();
      const alerta = await this.alertas.create({
        header: '¡Pedido enviado!',
        message: `Pedido N.° ${r.id} · ${r.totalQuantity} unidades · Total $${r.discountedTotal.toFixed(2)}`,
        buttons: ['Genial'],
      });
      await alerta.present();
      this.modalCtrl.dismiss();
    } catch {
      await loading.dismiss();
      const alerta = await this.alertas.create({
        header: 'Sin conexión',
        message: 'No se pudo enviar el pedido. Revisa tu internet.',
        buttons: ['OK'],
      });
      await alerta.present();
    }
  }
}
