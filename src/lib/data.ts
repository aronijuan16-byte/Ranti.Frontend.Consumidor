import { Category, Product, SearchCategory, TrendingProduct } from "./types";

export const popularCategories: Category[] = [
  {
    id: "lacteos",
    name: "Lácteos",
    image:
      "https://images.unsplash.com/photo-1550583724-b2692b85b150?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: "vegetales",
    name: "Vegetales",
    image:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: "tuberculos",
    name: "Tubérculos",
    image:
      "https://images.unsplash.com/photo-1518977676601-b53f82aba655?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: "carne",
    name: "Carne",
    image:
      "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: "ganado",
    name: "Ganado",
    image:
      "https://images.unsplash.com/photo-1546445317-29f4545e9d53?q=80&w=200&auto=format&fit=crop",
  },
];

export const featuredProducts: Product[] = [
  {
    id: "yogur-natural",
    name: "Yogur natural",
    unit: "S/13.00 x L.",
    price: 13.0,
    rating: 4.8,
    reviews: 120,
    image:
      "https://images.unsplash.com/photo-1571212515416-fca88c04c123?q=80&w=400&auto=format&fit=crop",
    favorite: true,
  },
  {
    id: "queso",
    name: "Queso",
    unit: "S/15.00 x kl.",
    price: 15.0,
    rating: 4.5,
    reviews: 89,
    image:
      "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "haba",
    name: "Haba",
    unit: "S/5.00 x kl.",
    price: 5.0,
    rating: 4.9,
    reviews: 210,
    image:
      "https://images.unsplash.com/photo-1615485020746-77f45e128a06?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "urban-pack",
    name: "Urban Explorer Pack",
    unit: "S/1.50 x u.",
    price: 1.5,
    rating: 4.2,
    reviews: 45,
    image:
      "https://images.unsplash.com/photo-1601593768799-76f2e9b5153a?q=80&w=400&auto=format&fit=crop",
  },
];

export const quickSaleProducts: Product[] = [
  {
    id: "carne-fresca",
    name: "Carne fresca",
    unit: "S/15.00 x kl.",
    price: 15.0,
    originalPrice: 17.0,
    rating: 4.6,
    reviews: 58,
    image:
      "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "terneros",
    name: "Terneros",
    unit: "S/2,500 c.u.",
    price: 2500,
    originalPrice: 2800,
    rating: 4.7,
    reviews: 12,
    image:
      "https://images.unsplash.com/photo-1546445317-29f4545e9d53?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "mechadora",
    name: "Mechadora",
    unit: "S/3.00 x kl.",
    price: 3.0,
    rating: 4.4,
    reviews: 33,
    image:
      "https://images.unsplash.com/photo-1560781290-7dc94c0f8f4f?q=80&w=400&auto=format&fit=crop",
  },
];

export const recentSearches: string[] = [
  "1 kilo de Naranjas",
  "4 kg de papa",
  "Yogurt",
  "2 kilos de carne",
];

export const searchCategories: SearchCategory[] = [
  { id: "frutas", name: "Frutas", color: "#0F2A5C" },
  { id: "lacteos", name: "Lácteos", color: "#E8720C" },
  { id: "bovinos", name: "Bovinos", color: "#C6CDD6" },
  { id: "vegenales", name: "Vegenales", color: "#B9C3CE" },
];

export const trendingProducts: TrendingProduct[] = [
  {
    id: "fresas",
    name: "Fresas nativas",
    description: "Fresar muy ricas y nutritivas",
    price: 29.0,
    rating: 4.9,
    tag: "DESTACADO",
    image:
      "https://images.unsplash.com/photo-1518635017498-87f514b751ba?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "naranjas",
    name: "4 kilos de naranjas",
    description: "Naranjas muy dulces y perfectas para comerlas en familia",
    price: 20.0,
    rating: 4.8,
    tag: "TENDENCIA",
    image:
      "https://images.unsplash.com/photo-1547514701-42782101795e?q=80&w=600&auto=format&fit=crop",
  },
];

export const currentUser = {
  name: "Alex Johnson",
  membership: "Gold Member",
  avatar:
    "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=300&auto=format&fit=crop",
  stats: {
    points: 2450,
    orders: 3,
    saved: 12,
  },
};

export const initialCart: { product: Product; quantity: number }[] = [
  {
    product: {
      id: "papa",
      name: "4 kg de papa",
      unit: "S/ 24.00",
      price: 24.0,
      rating: 0,
      reviews: 0,
      image:
        "https://images.unsplash.com/photo-1518977676601-b53f82aba655?q=80&w=200&auto=format&fit=crop",
    },
    quantity: 1,
  },
  {
    product: {
      id: "huevos",
      name: "5 kilos de huevos",
      unit: "S/ 34.00",
      price: 34.0,
      rating: 0,
      reviews: 0,
      image:
        "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?q=80&w=200&auto=format&fit=crop",
    },
    quantity: 1,
  },
  {
    product: {
      id: "leche",
      name: "2 Litros de leche",
      unit: "S/ 16.00",
      price: 16.0,
      rating: 0,
      reviews: 0,
      image:
        "https://images.unsplash.com/photo-1550583724-b2692b85b150?q=80&w=200&auto=format&fit=crop",
    },
    quantity: 1,
  },
];
