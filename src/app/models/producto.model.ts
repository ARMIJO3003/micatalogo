export interface ProductoResumen {
  id: number;
  title: string;
  price: number;
  discountPercentage: number;
  rating: number;
  thumbnail: string;
  category: string;
  stock: number;
}

export interface Resena {
  rating: number;
  comment: string;
  date: string;
  reviewerName: string;
}

export interface Producto extends ProductoResumen {
  description: string;
  brand?: string;
  images: string[];
  tags: string[];
  warrantyInformation: string;
  shippingInformation: string;
  returnPolicy: string;
  availabilityStatus: string;
  minimumOrderQuantity: number;
  dimensions: { width: number; height: number; depth: number };
  weight: number;
  reviews: Resena[];
}

export interface RespuestaProductos {
  products: ProductoResumen[];
  total: number;
  skip: number;
  limit: number;
}

export interface Categoria {
  slug: string;
  name: string;
}

export type Orden = 'relevancia' | 'precio-asc' | 'precio-desc' | 'rating';
