import { Component, input, output } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { IonCard, IonCardContent, IonButton, IonIcon, IonBadge, IonImg } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { cartOutline } from 'ionicons/icons';
import { ProductoResumen } from '../../models/producto.model';
import { precioFinal } from '../../services/carrito.service';
import { EstrellasComponent } from '../estrellas/estrellas.component';

@Component({
  selector: 'app-tarjeta-producto',
  templateUrl: './tarjeta-producto.component.html',
  styleUrls: ['./tarjeta-producto.component.scss'],
  imports: [CurrencyPipe, RouterLink, IonCard, IonCardContent, IonButton, IonIcon, IonBadge, IonImg, EstrellasComponent],
})
export class TarjetaProductoComponent {
  producto = input.required<ProductoResumen>();
  agregar = output<ProductoResumen>();
  precioFinal = precioFinal;

  constructor() {
    addIcons({ cartOutline });
  }

  alTocarAgregar(): void {
    this.agregar.emit(this.producto());
  }
}
