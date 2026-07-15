import { api } from "../lib/api";
import { Store } from "../types/store";

export const StoreService = {
  async getAllStores(): Promise<Store[]> {
    const response = await api.get("/stores");

    console.log("API Response:", response.data);

    return response.data.data;
  },
};








