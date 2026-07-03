export interface Room {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  features: string[];
}

export interface RoomsData {
  rooms: Room[];
}
