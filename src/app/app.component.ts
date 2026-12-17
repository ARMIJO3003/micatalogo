import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import {
  IonApp,
  IonSplitPane,
  IonMenu,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonListHeader,
  IonMenuToggle,
  IonItem,
  IonIcon,
  IonLabel,
  IonNote,
  IonSkeletonText,
  IonRouterOutlet,
  IonBadge,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { grid, search, informationCircle, pricetag, cart, alertCircle } from 'ionicons/icons';
import { ProductosApiService } from './services/productos-api.service';
import { CarritoService } from './services/carrito.service';
import { CarritoModalService } from './services/carrito-modal.service';
import { Categoria } from './models/producto.model';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  imports: [
    RouterLink,
    RouterLinkActive,
    IonApp,
    IonSplitPane,
    IonMenu,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonList,
    IonListHeader,
    IonMenuToggle,
    IonItem,
    IonIcon,
    IonLabel,
    IonNote,
    IonSkeletonText,
    IonRouterOutlet,
    IonBadge,
  ],
})
export class AppComponent {
  private api = inject(ProductosApiService);
  carrito = inject(CarritoService);
  modalCarrito = inject(CarritoModalService);

  paginas = [
    { titulo: 'Catálogo', url: '/catalogo', icono: 'grid' },
    { titulo: 'Buscar', url: '/buscar', icono: 'search' },
    { titulo: 'Acerca de', url: '/acerca', icono: 'information-circle' },
  ];

  categorias = signal<Categoria[] | null>(null);
  errorCategorias = signal(false);

  constructor() {
    addIcons({ grid, search, informationCircle, pricetag, cart, alertCircle });
    this.carrito.cargar();
    this.cargarCategorias();
  }

  async cargarCategorias(): Promise<void> {
    try {
      this.categorias.set(await this.api.categorias());
    } catch {
      this.errorCategorias.set(true);
      this.categorias.set([]);
    }
  }
}
