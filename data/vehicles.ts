import { Vehicle } from "@/types/vehicle";

export const vehicles: Vehicle[] = [
  {
    id: 1,
    brand: "Toyota",
    model: "Corolla Cross",
    year: 2024,
    fuel: "Nafta",
    image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=600&h=400&fit=crop",
    badge: "Nuevo",
    featured: true,
  },
  {
    id: 2,
    brand: "Volkswagen",
    model: "Amarok V6",
    year: 2023,
    fuel: "Diesel",
    image: "https://images.unsplash.com/photo-1559416523-140ddc3d238c?w=600&h=400&fit=crop",
    badge: "Destacado",
    featured: true,
  },
  {
    id: 3,
    brand: "Ford",
    model: "Ranger Limited",
    year: 2024,
    fuel: "Diesel",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600&h=400&fit=crop",
    badge: "Nuevo",
    featured: true,
  },
  {
    id: 4,
    brand: "Chevrolet",
    model: "Cruze RS",
    year: 2023,
    fuel: "Nafta",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600&h=400&fit=crop",
    badge: null,
    featured: false,
  },
  {
    id: 5,
    brand: "Honda",
    model: "HR-V EXL",
    year: 2024,
    fuel: "Nafta",
    image: "https://images.unsplash.com/photo-1606611013016-969c19ba27bb?w=600&h=400&fit=crop",
    badge: "Nuevo",
    featured: false,
  },
  {
    id: 6,
    brand: "Fiat",
    model: "Cronos Drive",
    year: 2023,
    fuel: "Nafta",
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=600&h=400&fit=crop",
    badge: "Oportunidad",
    featured: false,
  },
  {
    id: 7,
    brand: "Peugeot",
    model: "208 Allure",
    year: 2024,
    fuel: "Nafta",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&h=400&fit=crop",
    badge: "Nuevo",
    featured: false,
  },
  {
    id: 8,
    brand: "Renault",
    model: "Duster Iconic",
    year: 2023,
    fuel: "Nafta",
    image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600&h=400&fit=crop",
    badge: null,
    featured: false,
  },
  {
    id: 9,
    brand: "Jeep",
    model: "Compass Limited",
    year: 2024,
    fuel: "Diesel",
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=600&h=400&fit=crop",
    badge: "Destacado",
    featured: false,
  },
  {
    id: 10,
    brand: "Nissan",
    model: "Kicks Exclusive",
    year: 2023,
    fuel: "Nafta",
    image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=600&h=400&fit=crop",
    badge: null,
    featured: false,
  },
  {
    id: 11,
    brand: "Toyota",
    model: "Hilux SRX",
    year: 2024,
    fuel: "Diesel",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop",
    badge: "Nuevo",
    featured: false,
  },
  {
    id: 12,
    brand: "Volkswagen",
    model: "Taos Highline",
    year: 2023,
    fuel: "Nafta",
    image: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=600&h=400&fit=crop",
    badge: "Oportunidad",
    featured: false,
  },
];

export const featuredVehicles = vehicles.filter((v) => v.featured);

export function getVehicleFullName(vehicle: Vehicle): string {
  return `${vehicle.brand} ${vehicle.model}`;
}

export function getVehicleById(id: number): Vehicle | undefined {
  return vehicles.find((v) => v.id === id);
}
