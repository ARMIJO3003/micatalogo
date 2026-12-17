import { Component, OnInit, computed, inject, input, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import {
  IonHeader,
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonTitle,
  IonContent,
  IonSegment,
  IonSegmentButton,
  IonLabel,
  IonAccordionGroup,
  IonAccordion,
  IonItem,
  IonList,
  IonAvatar,
  IonBadge,
  IonChip,
  IonFooter,
  IonButton,
  IonIcon,
  IonPopover,
  IonSkeletonText,
  IonNote,
  NavController,
  ToastController,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  ellipsisVertical,
  shareSocial,
  pricetag,
  search,
  cart,
  add,
  remove,
  cube,
  shieldCheckmark,
  returnDownBack,
  resize,
  cloudOfflineOutline,
} from 'ionicons/icons';
import { Haptics, ImpactStyle } from '@capacitor/haptics';
import { ProductosApiService } from '../../services/productos-api.service';
import { CarritoService, precioFinal } from '../../services/carrito.service';
import { Producto } from '../../models/producto.model';
import { EstrellasComponent } from '../../components/estrellas/estrellas.component';
import { BotonCarritoComponent } from '../../components/boton-carrito/boton-carrito.component';

type Seccion = 'descripcion' | 'detalles' | 'resenas';

@Component({
  selector: 'app-detalle',
  templateUrl: './detalle.page.html',
  styleUrls: ['./detalle.page.scss'],
  imports: [
    CurrencyPipe,
    DatePipe,
    IonHeader,
    IonToolbar,
    IonButtons,
    IonBackButton,
    IonTitle,
    IonContent,
    IonSegment,
    IonSegmentButton,
    IonLabel,
    IonAccordionGroup,
    IonAccordion,
    IonItem,
    IonList,
    IonAvatar,
    IonBadge,
    IonChip,
    IonFooter,
    IonButton,
    IonIcon,
    IonPopover,
    IonSkeletonText,
    IonNote,
    EstrellasComponent,
    BotonCarritoComponent,
  ],
})
export class DetallePage implements OnInit {
  private api = inject(ProductosApiService);
  private carrito = inject(CarritoService);
  private nav = inject(NavController);
  private toast = inject(ToastController);

  id = input.required<string>();
  producto = signal<Producto | null>(null);
  error = signal(false);
  cantidad = signal(1);
  seccion = signal<Seccion>('descripcion');
  fotoActual = signal(0);
  precio = computed(() => (this.producto() ? precioFinal(this.producto()!) : 0));

  constructor() {
    addIcons({
      ellipsisVertical,
      shareSocial,
      pricetag,
      search,
      cart,
      add,
      remove,
      cube,
      shieldCheckmark,
      returnDownBack,
      resize,
      cloudOfflineOutline,
    });
  }

  async ngOnInit(): Promise<void> {
    this.error.set(false);
    try {
      this.producto.set(await this.api.obtener(Number(this.id())));
    } catch {
      this.error.set(true);
    }
  }

  cambiarSeccion(evento: CustomEvent): void {
    this.seccion.set(evento.detail.value as Seccion);
  }

  alDeslizar(evento: Event): void {
    const el = evento.target as HTMLElement;
    this.fotoActual.set(Math.round(el.scrollLeft / el.clientWidth));
  }

  sumar(delta: number): void {
    this.cantidad.update((n) => Math.max(1, n + delta));
  }

  async agregar(): Promise<void> {
    const p = this.producto();
    if (!p) return;
    this.carrito.agregar(p, this.cantidad());
    await Haptics.impact({ style: ImpactStyle.Light }).catch(() => {});
    (
      await this.toast.create({
        message: `${this.cantidad()} x ${p.title} agregado`,
        duration: 1400,
        position: 'top',
        color: 'success',
      })
    ).present();
    this.cantidad.set(1);
  }

  async compartir(): Promise<void> {
    const p = this.producto()!;
    const texto = `${p.title} a solo $${this.precio()} en MiCatálogo`;
    if (navigator.share) {
      await navigator.share({ title: p.title, text: texto }).catch(() => {});
    } else {
      await navigator.clipboard?.writeText(texto);
      (
        await this.toast.create({
          message: 'Texto copiado para compartir',
          duration: 1200,
        })
      ).present();
    }
  }

  verCategoria(): void {
    this.nav.navigateRoot(['/categoria', this.producto()!.category]);
  }

  buscarSimilares(): void {
    this.nav.navigateForward(['/buscar'], {
      queryParams: { q: this.producto()!.title.split(' ')[0] },
    });
  }

  iniciales(nombre: string): string {
    return nombre
      .split(' ')
      .slice(0, 2)
      .map((p) => p[0])
      .join('')
      .toUpperCase();
  }
}
