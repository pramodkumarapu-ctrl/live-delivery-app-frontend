
export interface Store {
  id: string;
  name: string;
  type: string;
  location: string;
  lat: number;
  lng: number;
  rating: number;
  is_open: boolean;
  tags: string[];
}