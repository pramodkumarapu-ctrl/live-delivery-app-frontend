
// app/types/product.ts

export interface Product {
  id: string;
  store_id: string;

  name: string;
  price: number;
  category: string;

  is_available: boolean;
  is_veg: boolean;

  stock: number;

  add_ons: Record<string, number>;
}