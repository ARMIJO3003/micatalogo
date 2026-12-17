import { Component, OnInit, inject, input, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonButtons,
  IonMenuButton,
  IonTitle,
  IonContent,
  IonSearchbar,
  IonList,
  IonItem,
  IonThumbnail,
  IonLabel,
  IonNote,
  IonChip,
  IonIcon,
  IonListHeader,
  IonButton,
  IonSpinner,
  IonInfiniteScroll,
  IonInfiniteScrollContent,
  InfiniteScrollCustomEvent,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { time, closeCircle, searchOutline } from 'ionicons/icons';
import { Preferences } from '@capacitor/preferences';
import { ProductosApiService } from '../../services/productos-api.service';
import { ProductoResumen } from '../../models/producto.model';
import { precioFinal } from '../../services/carrito.service';
import { EstrellasComponent } from '../../components/estrellas/estrellas.component';
import { BotonCarritoComponent } from '../../components/boton-carrito/boton-carrito.component';

const CLAVE_RECIENTES = 'micatalogo.recientes';

@Component({
  selector: 'app-buscar',
  templateUrl: './buscar.page.html',
  styles: [
    `
      ion-thumbnail {
        border-radius: 12px;
        background: #f4f0ff;
      }
      .estado {
        text-align: center;
        padding: 40px 20px;
        color: var(--ion-color-medium);
      }
      .estado ion-icon {
        font-size: 56px;
      }
      .chips {
        padding: 0 10px;
      }
    `,
  ],
  imports: [
    CurrencyPipe,
    RouterLink,
    IonHeader,
    IonToolbar,
    IonButtons,
    IonMenuButton,
    IonTitle,
    IonContent,
    IonSearchbar,
    IonList,
    IonItem,
    IonThumbnail,
    IonLabel,
    IonNote,
    IonChip,
    IonIcon,
    IonListHeader,
    IonButton,
    IonSpinner,
    IonInfiniteScroll,
    IonInfiniteScrollContent,
    EstrellasComponent,
    BotonCarritoComponent,
  ],
})
export class BuscarPage implements OnInit {
  private api = inject(ProductosApiService);
  private router = inject(Router);

  q = input<string>();
  texto = signal('');
  resultados = signal<ProductoResumen[]>([]);
  total = signal(0);
  pagina = signal(0);
  buscando = signal(false);
  error = signal(false);
  recientes = signal<string[]>([]);
  precioFinal = precioFinal;

  constructor() {
    addIcons({ time, closeCircle, searchOutline });
  }

  async ngOnInit(): Promise<void> {
    const { value } = await Preferences.get({ key: CLAVE_RECIENTES });
    this.recientes.set(value ? JSON.parse(value) : ['phone', 'laptop', 'perfume']);
    if (this.q()) this.buscar(this.q()!);
  }

  alEscribir(evento: CustomEvent): void {
    this.buscar(String(evento.detail.value ?? '').trim());
  }

  async buscar(texto: string): Promise<void> {
    this.texto.set(texto);
    this.router.navigate([], { queryParams: { q: texto || null }, replaceUrl: true });
    if (texto.length < 2) {
      this.resultados.set([]);
      this.total.set(0);
      return;
    }
    this.buscando.set(true);
    this.error.set(false);
    try {
      const r = await this.api.buscar(texto, 0);
      if (texto !== this.texto()) return;
      this.resultados.set(r.products);
      this.total.set(r.total);
      this.pagina.set(0);
      this.recordar(texto);
    } catch {
      this.error.set(true);
    } finally {
      this.buscando.set(false);
    }
  }

  async cargarMas(evento: InfiniteScrollCustomEvent): Promise<void> {
    try {
      const siguiente = this.pagina() + 1;
      const r = await this.api.buscar(this.texto(), siguiente);
      this.resultados.update((l) => [...l, ...r.products]);
      this.pagina.set(siguiente);
    } finally {
      evento.target.complete();
    }
  }

  private recordar(texto: string): void {
    const lista = [texto, ...this.recientes().filter((t) => t !== texto)].slice(0, 6);
    this.recientes.set(lista);
    Preferences.set({ key: CLAVE_RECIENTES, value: JSON.stringify(lista) });
  }

  borrarRecientes(): void {
    this.recientes.set([]);
    Preferences.remove({ key: CLAVE_RECIENTES });
  }
}
