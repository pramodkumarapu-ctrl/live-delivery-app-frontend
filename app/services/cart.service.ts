
import { api } from "../lib/api";
import { Cart } from "../types/cart";

export const CartService = {
  async getAllCartItems(): Promise<Cart[]> {
    const response = await api.get("/cart");

    console.log(response.data);

    return response.data.data;
  },
};