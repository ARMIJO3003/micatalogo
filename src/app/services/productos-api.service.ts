import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { API_URL, TAMANO_PAGINA } from '../core/api.config';
import { Categoria, Orden, Producto, RespuestaProductos } from '../models/producto.model';

const CAMPOS_LISTA = 'id,title,price,discountPercentage,rating,thumbnail,category,stock';

@Injectable({ providedIn: 'root' })
export class ProductosApiService {
  private http = inject(HttpClient);

  private parametros(pagina: number, orden: Orden): HttpParams {
    let p = new HttpParams()
      .set('limit', TAMANO_PAGINA)
      .set('skip', pagina * TAMANO_PAGINA)
      .set('select', CAMPOS_LISTA);

    if (orden === 'precio-asc') p = p.set('sortBy', 'price').set('order', 'asc');
    if (orden === 'precio-desc') p = p.set('sortBy', 'price').set('order', 'desc');
    if (orden === 'rating') p = p.set('sortBy', 'rating').set('order', 'desc');
    return p;
  }

  listar(pagina = 0, orden: Orden = 'relevancia'): Promise<RespuestaProductos> {
    return firstValueFrom(
      this.http.get<RespuestaProductos>(`${API_URL}/products`, {
        params: this.parametros(pagina, orden),
      })
    );
  }

  porCategoria(slug: string, pagina = 0, orden: Orden = 'relevancia'): Promise<RespuestaProductos> {
    return firstValueFrom(
      this.http.get<RespuestaProductos>(`${API_URL}/products/category/${slug}`, {
        params: this.parametros(pagina, orden),
      })
    );
  }

  buscar(texto: string, pagina = 0): Promise<RespuestaProductos> {
    const params = this.parametros(pagina, 'relevancia').set('q', texto);
    return firstValueFrom(
      this.http.get<RespuestaProductos>(`${API_URL}/products/search`, { params })
    );
  }

  obtener(id: number): Promise<Producto> {
    return firstValueFrom(this.http.get<Producto>(`${API_URL}/products/${id}`));
  }

  async categorias(): Promise<Categoria[]> {
    const lista = await firstValueFrom(
      this.http.get<(Categoria | string)[]>(`${API_URL}/products/categories`)
    );
    return lista.map((c) =>
      typeof c === 'string' ? { slug: c, name: c } : { slug: c.slug, name: c.name }
    );
  }

  crearPedido(
    items: { id: number; quantity: number }[]
  ): Promise<{ id: number; total: number; discountedTotal: number; totalQuantity: number }> {
    return firstValueFrom(
      this.http.post<{ id: number; total: number; discountedTotal: number; totalQuantity: number }>(
        `${API_URL}/carts/add`,
        { userId: 1, products: items }
      )
    );
  }
}
