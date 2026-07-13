export type Category = {
  id: string;
  name: string;
  image: string;
};

export type Product = {
  id: string;
  name: string;
  unit: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  favorite?: boolean;
  badge?: string;
};

export type SearchCategory = {
  id: string;
  name: string;
  color: string;
};

export type TrendingProduct = {
  id: string;
  name: string;
  description: string;
  price: number;
  rating: number;
  image: string;
  tag?: string;
};

export type CartItem = {
  product: Product;
  quantity: number;
};
