export interface Vehicle {
  id: number;
  brand: string;
  model: string;
  year: number;
  fuel: "Nafta" | "Diesel" | "Híbrido" | "Eléctrico" | "GNC";
  image: string;
  badge: "Nuevo" | "Destacado" | "Oportunidad" | null;
  featured: boolean;
}

export type VehicleBadge = Vehicle["badge"];
export type FuelType = Vehicle["fuel"];
