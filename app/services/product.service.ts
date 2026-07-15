
import { api } from "../lib/api";
import { Product } from "../types/product";

export const ProductService = {
  async getAllProducts(): Promise<Product[]> {
    const response = await api.get("/products");

    console.log(response.data);

    return response.data.data;
  },
};





